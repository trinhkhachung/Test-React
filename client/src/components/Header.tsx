import { Layout, Menu, Drawer, Button, Grid, Space } from "antd";
import { MenuOutlined } from "@ant-design/icons";
import { useState } from "react";
import './index.scss';

const { Header: AntHeader } = Layout;

const items = [
    { key: "1", label: "Home" },
    { key: "2", label: "About" },
    { key: "3", label: "Contact" },
];

export default function AppHeader() {
    const [open, setOpen] = useState(false);
    const screens = Grid.useBreakpoint();

    return (
        <AntHeader className="header-container">
            <div className="container max-w-[1280px] mx-auto flex items-center py-[16px] md:py-[30px] px-[16px] md:px-[0]">
                <div className="flex items-center gap-6">
                    <div className="font-bold text-lg">MyLogo</div>
                    {screens.lg ? <Menu mode="horizontal" items={items} /> : null}
                </div>

                {!screens.lg ? (
                    <Button
                        type="text"
                        icon={<MenuOutlined style={{ color: '#fff' }} />}
                        onClick={() => setOpen(true)}
                        className="ml-auto"
                        style={{ color: '#fff' }}
                    />
                ) : (
                    <Space className="ml-auto" size="middle">
                        <Button type="default">Đăng nhập</Button>
                        <Button type="primary">Đăng ký</Button>
                    </Space>
                )}
            </div>

            <Drawer open={open} onClose={() => setOpen(false)} placement="right">
                <Menu mode="inline" items={items} />
                <Space style={{ marginTop: 16 }} size="middle" direction="vertical">
                    <Button block type="default">Đăng nhập</Button>
                    <Button block type="primary">Đăng ký</Button>
                </Space>
            </Drawer>
        </AntHeader>
    );
}

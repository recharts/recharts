import{R as e}from"./iframe-CN1AN5LN.js";import{A as a}from"./AreaChart-BeMen3eK.js";import{R as r}from"./zIndexSlice-u05u7zAi.js";import{p as d}from"./Page-Cj8EiXz7.js";import{C as o}from"./CartesianGrid-DOfCewOT.js";import{X as i}from"./XAxis-Dzr83kff.js";import{Y as m}from"./YAxis-vCX8Ovof.js";import{A as s}from"./Area-BkNGeUZX.js";import{T as p}from"./Tooltip-VO54Hrkc.js";import{L as f}from"./LineChart-CDSrQw8H.js";import{L as x}from"./Line-CzEz9jru.js";import"./preload-helper-Dp1pzeXC.js";import"./RechartsWrapper-caiRhx8t.js";import"./resolveDefaultProps-Ch6fsWyB.js";import"./get-cmkoey9f.js";import"./axisSelectors-DFZHyQN7.js";import"./redux-toolkit.esm-_krlryYS.js";import"./index-BFxi70_K.js";import"./index-ChjBmVAs.js";import"./polarAxisSelectors-COjKdOB9.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-Bz2NuVzq.js";import"./index-Bsl33Ncu.js";import"./index-Bj72rJ_c.js";import"./renderedTicksSlice-DMvQ_UGh.js";import"./index-P2TJPk7Q.js";import"./fillDefinitions-DFshyZ7S.js";import"./CartesianChart-BObbz6e9.js";import"./chartDataContext-CpduDtRM.js";import"./CategoricalChart-DC0axVxv.js";import"./CartesianAxis-BQzs2wYB.js";import"./Layer-1pa3JOrD.js";import"./Text-Cd0WE1dY.js";import"./ZIndexLayer-XpVD8vUr.js";import"./Label-CC56Cfht.js";import"./types-BfiIc7IO.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./getRadiusAndStrokeWidthFromDot-BdizvSjK.js";import"./dataEntryStyles-B8XGJmY0.js";import"./ActivePoints-wgwxYNpa.js";import"./Dot-LQhQZO0W.js";import"./activeStyles-BEuBhzNv.js";import"./useAnimationId-DxH4j14V.js";import"./Symbols-ej7CR3Yu.js";import"./symbol-Cd5H_P5H.js";import"./path-BBMZd4YL.js";import"./SetGraphicalItem-DGfsJQNT.js";import"./ActiveShapeUtils-B6RjXd91.js";import"./Curve-Bh5SvVJ_.js";import"./step-i3WELPvP.js";import"./useZoomAwareAnimation-lyJfk_DZ.js";import"./useEffectiveDataKey-BFlRa3ST.js";import"./getUniqPayload-BUFiq9-u.js";import"./uniqBy-BBVJFqFT.js";import"./iteratee-Oyo2IXsm.js";import"./isArguments-CNxgmk--.js";import"./Cross-Bc7GYdSP.js";import"./Rectangle-D6Scz5M2.js";import"./util-Dxo8gN5i.js";import"./Sector-O7hSJXH6.js";import"./ErrorBarContext-F95h76mJ.js";const Pe={component:a},t={render:()=>e.createElement(e.Fragment,null,e.createElement("p",null,"Resize the window to test ResponsiveContainer"),e.createElement("div",{className:"flex-parent"},e.createElement(r,{width:"100%",className:"flex-child"},e.createElement(a,{data:d,margin:{top:10,right:30,left:0,bottom:0}},e.createElement(o,{strokeDasharray:"3 3"}),e.createElement(i,{dataKey:"name"}),e.createElement(m,null),e.createElement(s,{type:"monotone",dataKey:"uv",stroke:"#8884d8",fill:"#8884d8"}),e.createElement(p,null))),e.createElement(r,{className:"flex-child"},e.createElement(f,{data:d,margin:{top:10,right:30,left:0,bottom:0}},e.createElement(o,{strokeDasharray:"3 3"}),e.createElement(i,{dataKey:"name"}),e.createElement(m,null),e.createElement(x,{type:"monotone",dataKey:"amt",stroke:"orange"}),e.createElement(p,null))))),args:{}},n={render:()=>{const l=[{name:"Page A",uv:4e3,pv:2400,amt:2400},{name:"Page B",uv:3e3,pv:1398,amt:2210},{name:"Page C",uv:2e3,pv:9800,amt:2290},{name:"Page D",uv:2780,pv:3908,amt:2e3},{name:"Page E",uv:1890,pv:4800,amt:2181},{name:"Page F",uv:2390,pv:3800,amt:2500},{name:"Page G",uv:3490,pv:4300,amt:2100}];return e.createElement("div",{style:{height:"100%",width:"100%",margin:0}},e.createElement("div",{style:{display:"flex",flexDirection:"row",height:"200px"}},e.createElement("div",{style:{flex:1}},e.createElement(r,null,e.createElement(a,{data:l,margin:{top:10,right:30,left:0,bottom:0}},e.createElement(i,{dataKey:"name"}),e.createElement(m,null),e.createElement(o,{strokeDasharray:"3 3"}),e.createElement(s,{type:"monotone",dataKey:"uv",stroke:"#8884d8",fill:"#8884d8"}),e.createElement(p,null)))),e.createElement("div",{style:{flex:1}},e.createElement(r,null,e.createElement(a,{data:l,margin:{top:10,right:30,left:0,bottom:0}},e.createElement(i,{dataKey:"name"}),e.createElement(m,null),e.createElement(o,{strokeDasharray:"3 3"}),e.createElement(s,{type:"monotone",dataKey:"uv",stroke:"#8884d8",fill:"#8884d8"}),e.createElement(p,null))))))}},be=["MultiChartFlexbox","ResponsiveContainerWithFlexbox"];var c,v,h;t.parameters={...t.parameters,docs:{...(c=t.parameters)==null?void 0:c.docs,source:{originalSource:`{
  render: () => {
    return <>
        <p>Resize the window to test ResponsiveContainer</p>
        <div className="flex-parent">
          <ResponsiveContainer width="100%" className="flex-child">
            <AreaChart data={pageData} margin={{
            top: 10,
            right: 30,
            left: 0,
            bottom: 0
          }}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="name" />
              <YAxis />
              <Area type="monotone" dataKey="uv" stroke="#8884d8" fill="#8884d8" />
              <Tooltip />
            </AreaChart>
          </ResponsiveContainer>
          <ResponsiveContainer className="flex-child">
            <LineChart data={pageData} margin={{
            top: 10,
            right: 30,
            left: 0,
            bottom: 0
          }}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="name" />
              <YAxis />
              <Line type="monotone" dataKey="amt" stroke="orange" />
              <Tooltip />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </>;
  },
  args: {}
}`,...(h=(v=t.parameters)==null?void 0:v.docs)==null?void 0:h.source}}};var g,u,y;n.parameters={...n.parameters,docs:{...(g=n.parameters)==null?void 0:g.docs,source:{originalSource:`{
  render: () => {
    const data = [{
      name: 'Page A',
      uv: 4000,
      pv: 2400,
      amt: 2400
    }, {
      name: 'Page B',
      uv: 3000,
      pv: 1398,
      amt: 2210
    }, {
      name: 'Page C',
      uv: 2000,
      pv: 9800,
      amt: 2290
    }, {
      name: 'Page D',
      uv: 2780,
      pv: 3908,
      amt: 2000
    }, {
      name: 'Page E',
      uv: 1890,
      pv: 4800,
      amt: 2181
    }, {
      name: 'Page F',
      uv: 2390,
      pv: 3800,
      amt: 2500
    }, {
      name: 'Page G',
      uv: 3490,
      pv: 4300,
      amt: 2100
    }];
    return <div style={{
      height: '100%',
      width: '100%',
      margin: 0
    }}>
        <div style={{
        display: 'flex',
        flexDirection: 'row',
        height: '200px'
      }}>
          <div style={{
          flex: 1
        }}>
            <ResponsiveContainer>
              <AreaChart data={data} margin={{
              top: 10,
              right: 30,
              left: 0,
              bottom: 0
            }}>
                <XAxis dataKey="name" />
                <YAxis />
                <CartesianGrid strokeDasharray="3 3" />
                <Area type="monotone" dataKey="uv" stroke="#8884d8" fill="#8884d8" />
                <Tooltip />
              </AreaChart>
            </ResponsiveContainer>
          </div>
          <div style={{
          flex: 1
        }}>
            <ResponsiveContainer>
              <AreaChart data={data} margin={{
              top: 10,
              right: 30,
              left: 0,
              bottom: 0
            }}>
                <XAxis dataKey="name" />
                <YAxis />
                <CartesianGrid strokeDasharray="3 3" />
                <Area type="monotone" dataKey="uv" stroke="#8884d8" fill="#8884d8" />
                <Tooltip />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>;
  }
}`,...(y=(u=n.parameters)==null?void 0:u.docs)==null?void 0:y.source}}};export{t as MultiChartFlexbox,n as ResponsiveContainerWithFlexbox,be as __namedExportsOrder,Pe as default};

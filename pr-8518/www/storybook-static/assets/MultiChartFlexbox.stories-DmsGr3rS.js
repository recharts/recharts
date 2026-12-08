import{R as e}from"./iframe-E2wcIDtR.js";import{A as a}from"./AreaChart-DkDA3Zkz.js";import{R as r}from"./zIndexSlice-BbCuaMJ2.js";import{p as d}from"./Page-Cj8EiXz7.js";import{C as o}from"./CartesianGrid-ClFKRq_0.js";import{X as i}from"./XAxis-BACCkBRE.js";import{Y as m}from"./YAxis-DB9HqXLt.js";import{A as s}from"./Area-DoRmpv9_.js";import{T as p}from"./Tooltip-DActK4Px.js";import{L as f}from"./LineChart-DFAeJEs1.js";import{L as x}from"./Line-DXB_uvLx.js";import"./preload-helper-Dp1pzeXC.js";import"./RechartsWrapper-Bqaff60J.js";import"./resolveDefaultProps-CQWiHgeL.js";import"./get-cmkoey9f.js";import"./axisSelectors-1_VXAR5r.js";import"./redux-toolkit.esm-JYS2LPTP.js";import"./index-DFaZdhyt.js";import"./index-hXWgREqP.js";import"./polarAxisSelectors-CLKv90AN.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DBTdbjfD.js";import"./index-BtXmyFse.js";import"./index-BqyOvZtk.js";import"./renderedTicksSlice-C9iZYB8o.js";import"./index-NlhXn3Cm.js";import"./fillDefinitions-Cxe_LDcY.js";import"./CartesianChart-CG6C3Nm0.js";import"./chartDataContext-CZj1s5cg.js";import"./CategoricalChart-CzY63iWh.js";import"./CartesianAxis-opLehof3.js";import"./Layer-C0YkVr4L.js";import"./Text-B5hhXUlk.js";import"./ZIndexLayer-DiT_7wTz.js";import"./Label-CrkP2NEu.js";import"./types-CNtmp2K0.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./getRadiusAndStrokeWidthFromDot-CBZZA28J.js";import"./dataEntryStyles-SUklJBkP.js";import"./ActivePoints-B3JxMZDK.js";import"./Dot-sEMW3_UL.js";import"./activeStyles-VIZpZPiM.js";import"./useAnimationId-MJu2JxDZ.js";import"./Symbols-BSa62ojo.js";import"./symbol-9xdGTtdD.js";import"./path-BBMZd4YL.js";import"./SetGraphicalItem-DSZwGaxw.js";import"./ActiveShapeUtils-Cv1y-IwC.js";import"./Curve-BO6ohFie.js";import"./step-DXBlY-sp.js";import"./useZoomAwareAnimation-CMbPFI3N.js";import"./useEffectiveDataKey-CMKfSmKy.js";import"./getUniqPayload-RgFq3-Au.js";import"./uniqBy-BQ6R7vPR.js";import"./iteratee-CNpaHrQ4.js";import"./isArguments-_9Z2AqP1.js";import"./Cross-2lZEe9ip.js";import"./Rectangle-D564Dzhv.js";import"./util-Dxo8gN5i.js";import"./Sector-Cdb82rh7.js";import"./ErrorBarContext-CFM-pUjM.js";const Pe={component:a},t={render:()=>e.createElement(e.Fragment,null,e.createElement("p",null,"Resize the window to test ResponsiveContainer"),e.createElement("div",{className:"flex-parent"},e.createElement(r,{width:"100%",className:"flex-child"},e.createElement(a,{data:d,margin:{top:10,right:30,left:0,bottom:0}},e.createElement(o,{strokeDasharray:"3 3"}),e.createElement(i,{dataKey:"name"}),e.createElement(m,null),e.createElement(s,{type:"monotone",dataKey:"uv",stroke:"#8884d8",fill:"#8884d8"}),e.createElement(p,null))),e.createElement(r,{className:"flex-child"},e.createElement(f,{data:d,margin:{top:10,right:30,left:0,bottom:0}},e.createElement(o,{strokeDasharray:"3 3"}),e.createElement(i,{dataKey:"name"}),e.createElement(m,null),e.createElement(x,{type:"monotone",dataKey:"amt",stroke:"orange"}),e.createElement(p,null))))),args:{}},n={render:()=>{const l=[{name:"Page A",uv:4e3,pv:2400,amt:2400},{name:"Page B",uv:3e3,pv:1398,amt:2210},{name:"Page C",uv:2e3,pv:9800,amt:2290},{name:"Page D",uv:2780,pv:3908,amt:2e3},{name:"Page E",uv:1890,pv:4800,amt:2181},{name:"Page F",uv:2390,pv:3800,amt:2500},{name:"Page G",uv:3490,pv:4300,amt:2100}];return e.createElement("div",{style:{height:"100%",width:"100%",margin:0}},e.createElement("div",{style:{display:"flex",flexDirection:"row",height:"200px"}},e.createElement("div",{style:{flex:1}},e.createElement(r,null,e.createElement(a,{data:l,margin:{top:10,right:30,left:0,bottom:0}},e.createElement(i,{dataKey:"name"}),e.createElement(m,null),e.createElement(o,{strokeDasharray:"3 3"}),e.createElement(s,{type:"monotone",dataKey:"uv",stroke:"#8884d8",fill:"#8884d8"}),e.createElement(p,null)))),e.createElement("div",{style:{flex:1}},e.createElement(r,null,e.createElement(a,{data:l,margin:{top:10,right:30,left:0,bottom:0}},e.createElement(i,{dataKey:"name"}),e.createElement(m,null),e.createElement(o,{strokeDasharray:"3 3"}),e.createElement(s,{type:"monotone",dataKey:"uv",stroke:"#8884d8",fill:"#8884d8"}),e.createElement(p,null))))))}},be=["MultiChartFlexbox","ResponsiveContainerWithFlexbox"];var c,v,h;t.parameters={...t.parameters,docs:{...(c=t.parameters)==null?void 0:c.docs,source:{originalSource:`{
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

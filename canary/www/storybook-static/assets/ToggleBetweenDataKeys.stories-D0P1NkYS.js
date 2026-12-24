import{r as p,R as t}from"./iframe-CWjVr7l_.js";import{L as m}from"./LineChart-D6y8lPxp.js";import{R as s}from"./zIndexSlice-LUCFNnCC.js";import{p as c}from"./Page-Cj8EiXz7.js";import{C as l}from"./CartesianGrid-BkQk_79z.js";import{X as d}from"./XAxis-CHi5ekFs.js";import{Y as y}from"./YAxis-ByV81AyM.js";import{L as u}from"./Legend-Bnv-eGxR.js";import{L as h}from"./Line-D9U8c7U6.js";import{T as g}from"./Tooltip-AHEFAuaX.js";import"./preload-helper-Dp1pzeXC.js";import"./RechartsWrapper-vGNaY4Hp.js";import"./resolveDefaultProps-BgJGGReE.js";import"./get-DkFe6FfX.js";import"./axisSelectors-DUEtrX9Q.js";import"./redux-toolkit.esm-C70gdhA1.js";import"./index-CpH99_Gg.js";import"./index-fE5nEKXr.js";import"./polarAxisSelectors-7mJ5z8zk.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DjXyNMUD.js";import"./index-DmwdfZc5.js";import"./index-3SCA_rO6.js";import"./renderedTicksSlice-C2AAv-yn.js";import"./index-DWDk6xIB.js";import"./fillDefinitions-DnDJUVZY.js";import"./CartesianChart-BRFxclVy.js";import"./chartDataContext-CqJ3cnH6.js";import"./CategoricalChart-Bo-PX7e6.js";import"./CartesianAxis-DFDTalf4.js";import"./tags-1ets24TJ.js";import"./Layer-BoITS_QW.js";import"./Text-HBgwxXhs.js";import"./ZIndexLayer-DHBlbpOr.js";import"./Label-DpLIr8P3.js";import"./types-SneHRM8y.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./Symbols-DGrGF2s2.js";import"./symbol-Bufh0qwT.js";import"./path-BBMZd4YL.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./useIsDotOffScreen-DH7urLEB.js";import"./dataEntryStyles-DTlpnaDM.js";import"./Curve-B5e8-bVQ.js";import"./step-BdR8RYWn.js";import"./useAnimationId-D2AlrX-O.js";import"./ActivePoints-C6saoBqA.js";import"./Dot-Duwp9Qcj.js";import"./activeStyles-DcW322SJ.js";import"./ErrorBarContext-C8jy3HZz.js";import"./SetGraphicalItem-CTy48YJ3.js";import"./ActiveShapeUtils-CK5zJ2OX.js";import"./useEffectiveDataKey-DDQg_H61.js";import"./Cross-DjCTBvfw.js";import"./Rectangle-DJSy_Z3J.js";import"./util-Dxo8gN5i.js";import"./Sector-O0Qy6bD8.js";const Ct={component:m,docs:{autodocs:!1}},e={render:()=>{const[r,o]=p.useState("pv");return t.createElement(t.Fragment,null,t.createElement("button",{type:"button",onClick:()=>{o(r==="pv"?"uv":"pv")}},"Change Data Key"),t.createElement(s,{width:"100%",height:"100%"},t.createElement(m,{width:500,height:400,data:c},t.createElement(l,{strokeDasharray:"3 3"}),t.createElement(d,{dataKey:"name"}),t.createElement(y,null),t.createElement(u,null),t.createElement(h,{type:"monotone",dataKey:r,stroke:"#8884d8",activeDot:{r:8}}),t.createElement(g,null))))}},Et=["ToggleBetweenDataKeys"];var a,i,n;e.parameters={...e.parameters,docs:{...(a=e.parameters)==null?void 0:a.docs,source:{originalSource:`{
  render: () => {
    const [dataKey, setDataKey] = useState('pv');
    return <>
        <button type="button" onClick={() => {
        if (dataKey === 'pv') {
          setDataKey('uv');
        } else {
          setDataKey('pv');
        }
      }}>
          Change Data Key
        </button>
        <ResponsiveContainer width="100%" height="100%">
          <LineChart width={500} height={400} data={pageData}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="name" />
            <YAxis />
            <Legend />
            <Line type="monotone" dataKey={dataKey} stroke="#8884d8" activeDot={{
            r: 8
          }} />
            <Tooltip />
          </LineChart>
        </ResponsiveContainer>
      </>;
  }
}`,...(n=(i=e.parameters)==null?void 0:i.docs)==null?void 0:n.source}}};export{e as ToggleBetweenDataKeys,Et as __namedExportsOrder,Ct as default};

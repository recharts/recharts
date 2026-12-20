import{r as p,R as t}from"./iframe-C4D6umSF.js";import{L as m}from"./LineChart-BkYYz0vm.js";import{R as s}from"./zIndexSlice-Dpj3K3HG.js";import{p as c}from"./Page-Cj8EiXz7.js";import{C as l}from"./CartesianGrid-CwLgII8t.js";import{X as d}from"./XAxis-MPWl1vSQ.js";import{Y as y}from"./YAxis-Bl_AS_p_.js";import{L as u}from"./Legend-Df8GdIHF.js";import{L as h}from"./Line-CpT77Ry1.js";import{T as g}from"./Tooltip-Bvj8zpd0.js";import"./preload-helper-Dp1pzeXC.js";import"./RechartsWrapper-B1obIGPp.js";import"./resolveDefaultProps-cIEmhIQb.js";import"./get-DkFe6FfX.js";import"./axisSelectors-Bam__OHV.js";import"./redux-toolkit.esm-CqWKusGE.js";import"./index-CYoiTywk.js";import"./index-C7EuyErn.js";import"./polarAxisSelectors-_sGPMHw3.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DjXyNMUD.js";import"./index-DvJhDwDo.js";import"./index-UDZfCN6h.js";import"./renderedTicksSlice-CSnBOxk2.js";import"./index-B9uxeUv0.js";import"./fillDefinitions-WqcpO2TD.js";import"./CartesianChart-Cksh85bV.js";import"./chartDataContext-CcnnyqKA.js";import"./CategoricalChart-DpcllboN.js";import"./CartesianAxis-BXLBBvab.js";import"./tags-1ets24TJ.js";import"./Layer-ByaqoHUO.js";import"./Text-nm5T_-yg.js";import"./ZIndexLayer-i9bkRWfC.js";import"./Label-B1xJ3MOM.js";import"./types-CuJ7im-L.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./Symbols-CfKfHV_f.js";import"./symbol-BWlGUZZ5.js";import"./path-BBMZd4YL.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./getMaxDotSize-BAbAHVJ4.js";import"./dataEntryStyles-YJ6Zm2kX.js";import"./Curve-C8c2hDC9.js";import"./step-BKAWmPiv.js";import"./useAnimationId-ldqBvHFm.js";import"./ActivePoints-1X1RxCuB.js";import"./Dot-K4AkKLkW.js";import"./activeStyles-XiuUxhqZ.js";import"./ErrorBarContext-DRq3ujak.js";import"./SetGraphicalItem-BRkUZ6Tq.js";import"./ActiveShapeUtils-Bc6lPwbf.js";import"./useEffectiveDataKey-4x01fZIe.js";import"./Cross-B-rI4eUF.js";import"./Rectangle-Vdf1HexM.js";import"./util-Dxo8gN5i.js";import"./Sector-ByaywHJC.js";const Ct={component:m,docs:{autodocs:!1}},e={render:()=>{const[r,o]=p.useState("pv");return t.createElement(t.Fragment,null,t.createElement("button",{type:"button",onClick:()=>{o(r==="pv"?"uv":"pv")}},"Change Data Key"),t.createElement(s,{width:"100%",height:"100%"},t.createElement(m,{width:500,height:400,data:c},t.createElement(l,{strokeDasharray:"3 3"}),t.createElement(d,{dataKey:"name"}),t.createElement(y,null),t.createElement(u,null),t.createElement(h,{type:"monotone",dataKey:r,stroke:"#8884d8",activeDot:{r:8}}),t.createElement(g,null))))}},Et=["ToggleBetweenDataKeys"];var a,i,n;e.parameters={...e.parameters,docs:{...(a=e.parameters)==null?void 0:a.docs,source:{originalSource:`{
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

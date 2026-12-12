import{r as p,R as t}from"./iframe-DDjgvGDu.js";import{L as m}from"./LineChart-BypB0rjZ.js";import{R as s}from"./zIndexSlice-l9tQQkZC.js";import{p as c}from"./Page-Cj8EiXz7.js";import{C as l}from"./CartesianGrid-DmJybLXi.js";import{X as d}from"./XAxis-mR7v7pq5.js";import{Y as y}from"./YAxis-CqdDP-Wx.js";import{L as u}from"./Legend-C6x16j0j.js";import{L as h}from"./Line-C9C5csEB.js";import{T as g}from"./Tooltip-Cmr8tK1B.js";import"./preload-helper-Dp1pzeXC.js";import"./RechartsWrapper-ludMHC1A.js";import"./resolveDefaultProps-DnIx90jR.js";import"./get-DkFe6FfX.js";import"./axisSelectors-XcfsjEwO.js";import"./redux-toolkit.esm-gB1Nwn4A.js";import"./index-DXWmuA6-.js";import"./index-nqrilFkd.js";import"./polarAxisSelectors-V1eX2Oo1.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DjXyNMUD.js";import"./index-D0-t3_2G.js";import"./index-Ba9qZBGt.js";import"./renderedTicksSlice-41aesmtz.js";import"./index-zZiEoUxx.js";import"./fillDefinitions-oHiZM5Vd.js";import"./CartesianChart-V9InkQiq.js";import"./chartDataContext-DXLGOjjP.js";import"./CategoricalChart-C1A8ecHy.js";import"./CartesianAxis-2mOyMJXt.js";import"./tags-1ets24TJ.js";import"./Layer-COk-ZNrY.js";import"./Text-BgcXQfyD.js";import"./ZIndexLayer-D6-mgljF.js";import"./Label-BtSI0x-2.js";import"./types-F3FTJl7o.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./Symbols-ByOjFBpq.js";import"./symbol-BIoNoTzn.js";import"./path-BBMZd4YL.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./getRadiusAndStrokeWidthFromDot-DGgXiOXz.js";import"./Curve-CGuW7V0x.js";import"./step-34f8S-bv.js";import"./useAnimationId-BbuQQNM0.js";import"./dataEntryStyles-CGcADouC.js";import"./ActivePoints-Cl9mrvBp.js";import"./Dot-D4JEhsWs.js";import"./activeStyles-4H7xa1xa.js";import"./ErrorBarContext-DN1XMOKJ.js";import"./SetGraphicalItem-CANbqAgc.js";import"./ActiveShapeUtils-Cls8V_Gi.js";import"./useEffectiveDataKey-Deu4X_-x.js";import"./Cross-DM_kv0js.js";import"./Rectangle-CB941A8t.js";import"./util-Dxo8gN5i.js";import"./Sector-tGsOVfcz.js";const Ct={component:m,docs:{autodocs:!1}},e={render:()=>{const[r,o]=p.useState("pv");return t.createElement(t.Fragment,null,t.createElement("button",{type:"button",onClick:()=>{o(r==="pv"?"uv":"pv")}},"Change Data Key"),t.createElement(s,{width:"100%",height:"100%"},t.createElement(m,{width:500,height:400,data:c},t.createElement(l,{strokeDasharray:"3 3"}),t.createElement(d,{dataKey:"name"}),t.createElement(y,null),t.createElement(u,null),t.createElement(h,{type:"monotone",dataKey:r,stroke:"#8884d8",activeDot:{r:8}}),t.createElement(g,null))))}},Et=["ToggleBetweenDataKeys"];var a,i,n;e.parameters={...e.parameters,docs:{...(a=e.parameters)==null?void 0:a.docs,source:{originalSource:`{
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

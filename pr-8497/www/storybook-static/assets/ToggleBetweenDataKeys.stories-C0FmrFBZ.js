import{r as p,R as t}from"./iframe-DGesmhLi.js";import{L as n}from"./LineChart-DN33ypHh.js";import{R as s}from"./zIndexSlice-WuNjvjek.js";import{p as c}from"./Page-Cj8EiXz7.js";import{C as l}from"./CartesianGrid-chqD1bgv.js";import{X as d}from"./XAxis-ks4DrKgB.js";import{Y as y}from"./YAxis-DyAEooqe.js";import{L as u}from"./Legend-BjrjY_Y2.js";import{L as h}from"./Line-BK0IEXvY.js";import{T as g}from"./Tooltip-DxzOW66z.js";import"./preload-helper-Dp1pzeXC.js";import"./RechartsWrapper-C0jc85JR.js";import"./resolveDefaultProps-CEKtfOWH.js";import"./get-cmkoey9f.js";import"./axisSelectors-CEpT93IM.js";import"./redux-toolkit.esm-DhIt5nlR.js";import"./index-hY8pduU5.js";import"./index-CEMfRbsx.js";import"./polarAxisSelectors-Dt-jj8ap.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-Bvmqcy9P.js";import"./index-CwRH-X28.js";import"./index-CpWqBKqt.js";import"./renderedTicksSlice-wvRQJYtr.js";import"./index-DpNCySaW.js";import"./fillDefinitions-CE5IcQMI.js";import"./CartesianChart-Y_f8yENe.js";import"./chartDataContext-DOrZuxrk.js";import"./CategoricalChart-nY6bCqlS.js";import"./CartesianAxis-CPAn6YxS.js";import"./Layer-CPYZrzD6.js";import"./Text-BT8urEin.js";import"./ZIndexLayer-DomeMTFM.js";import"./Label-LoCymn4l.js";import"./types-jZYkQkaf.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./Symbols-B0oWqiWv.js";import"./symbol-CBox61pO.js";import"./path-BBMZd4YL.js";import"./getUniqPayload-BZEtILgr.js";import"./uniqBy-BibiG6RX.js";import"./iteratee-BfokSBjM.js";import"./isArguments-CIy8WeK-.js";import"./getRadiusAndStrokeWidthFromDot-mTuaDtHz.js";import"./Curve-JUMG91ut.js";import"./step-Cu4ohVzv.js";import"./useZoomAwareAnimation-CVroMSoJ.js";import"./dataEntryStyles-rTX-_Dkp.js";import"./ActivePoints-BaaJvc47.js";import"./Dot-B6xgGl_I.js";import"./activeStyles-B6Nt-Y1f.js";import"./useAnimationId-DHsBjQAD.js";import"./ErrorBarContext-B_oOI55X.js";import"./SetGraphicalItem-e65eUKz6.js";import"./ActiveShapeUtils-AFOwwj6S.js";import"./useEffectiveDataKey-B2XIFEPP.js";import"./Cross-kgORemyr.js";import"./Rectangle-QfoJ2x-z.js";import"./util-Dxo8gN5i.js";import"./Sector-D83YeyLC.js";const Lt={component:n,docs:{autodocs:!1}},e={render:()=>{const[r,o]=p.useState("pv");return t.createElement(t.Fragment,null,t.createElement("button",{type:"button",onClick:()=>{o(r==="pv"?"uv":"pv")}},"Change Data Key"),t.createElement(s,{width:"100%",height:"100%"},t.createElement(n,{width:500,height:400,data:c},t.createElement(l,{strokeDasharray:"3 3"}),t.createElement(d,{dataKey:"name"}),t.createElement(y,null),t.createElement(u,null),t.createElement(h,{type:"monotone",dataKey:r,stroke:"#8884d8",activeDot:{r:8}}),t.createElement(g,null))))}},wt=["ToggleBetweenDataKeys"];var a,i,m;e.parameters={...e.parameters,docs:{...(a=e.parameters)==null?void 0:a.docs,source:{originalSource:`{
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
}`,...(m=(i=e.parameters)==null?void 0:i.docs)==null?void 0:m.source}}};export{e as ToggleBetweenDataKeys,wt as __namedExportsOrder,Lt as default};

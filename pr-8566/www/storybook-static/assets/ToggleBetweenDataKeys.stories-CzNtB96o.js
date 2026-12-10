import{r as p,R as t}from"./iframe-DpOk1uds.js";import{L as m}from"./LineChart-BQSI6gbZ.js";import{R as s}from"./zIndexSlice-DfFZSuZ3.js";import{p as c}from"./Page-Cj8EiXz7.js";import{C as l}from"./CartesianGrid-DAVR5GWw.js";import{X as d}from"./XAxis-B4h1fUQb.js";import{Y as y}from"./YAxis-CHbjJZdP.js";import{L as u}from"./Legend-b_tn0uLJ.js";import{L as h}from"./Line-DgIehnkI.js";import{T as g}from"./Tooltip-CB29FzWT.js";import"./preload-helper-Dp1pzeXC.js";import"./RechartsWrapper-Bg0lOnn9.js";import"./resolveDefaultProps-DPKLeAfk.js";import"./get-DkFe6FfX.js";import"./axisSelectors-CwjGIVdp.js";import"./redux-toolkit.esm-DaKARlXo.js";import"./index-dchfph7W.js";import"./index-QJBFeUJA.js";import"./polarAxisSelectors-C3pXNYe3.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DjXyNMUD.js";import"./index-D8uuI8CH.js";import"./index-Dh9UWSjL.js";import"./renderedTicksSlice-BCXgF-Xm.js";import"./index-CkqLOhor.js";import"./fillDefinitions-Cw_ce5HI.js";import"./CartesianChart-uevzGr_y.js";import"./chartDataContext-BZW64Ujk.js";import"./CategoricalChart-VUpH8vDm.js";import"./CartesianAxis-DqFPhETo.js";import"./tags-1ets24TJ.js";import"./Layer-Bxtcgvwy.js";import"./Text-CPk6yvrQ.js";import"./ZIndexLayer-C2x6ttZZ.js";import"./Label-CFwP1wSj.js";import"./types-DWibARJ5.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./Symbols-Cx-qYfjg.js";import"./symbol-CB4EnIrM.js";import"./path-BBMZd4YL.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./getRadiusAndStrokeWidthFromDot-REedQ_R5.js";import"./Curve-T1eAvDsE.js";import"./step-B4pZ8usb.js";import"./useAnimationId-Dz-QwnEr.js";import"./dataEntryStyles-CCLQ4_ti.js";import"./ActivePoints-BZ8kbjhg.js";import"./Dot-DenTnnrP.js";import"./activeStyles-DzrHxoPR.js";import"./ErrorBarContext-ByqWTpmf.js";import"./SetGraphicalItem-YYwGglj9.js";import"./ActiveShapeUtils-Bplg8ghV.js";import"./useEffectiveDataKey-lsKNUhT4.js";import"./Cross-DXts8bxc.js";import"./Rectangle-CsnSZN8d.js";import"./util-Dxo8gN5i.js";import"./Sector-DgyTxi9i.js";const Ct={component:m,docs:{autodocs:!1}},e={render:()=>{const[r,o]=p.useState("pv");return t.createElement(t.Fragment,null,t.createElement("button",{type:"button",onClick:()=>{o(r==="pv"?"uv":"pv")}},"Change Data Key"),t.createElement(s,{width:"100%",height:"100%"},t.createElement(m,{width:500,height:400,data:c},t.createElement(l,{strokeDasharray:"3 3"}),t.createElement(d,{dataKey:"name"}),t.createElement(y,null),t.createElement(u,null),t.createElement(h,{type:"monotone",dataKey:r,stroke:"#8884d8",activeDot:{r:8}}),t.createElement(g,null))))}},Et=["ToggleBetweenDataKeys"];var a,i,n;e.parameters={...e.parameters,docs:{...(a=e.parameters)==null?void 0:a.docs,source:{originalSource:`{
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

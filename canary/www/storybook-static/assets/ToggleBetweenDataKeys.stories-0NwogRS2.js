import{r as p,R as t}from"./iframe-C_J7XnBE.js";import{L as m}from"./LineChart-sMThJpeQ.js";import{R as s}from"./zIndexSlice-ByreKK3A.js";import{p as c}from"./Page-Cj8EiXz7.js";import{C as l}from"./CartesianGrid-DQz7Ya3K.js";import{X as d}from"./XAxis-Dgr-lQ8A.js";import{Y as y}from"./YAxis-B6NwUvD5.js";import{L as u}from"./Legend-B934a_oH.js";import{L as h}from"./Line-CgeC6B8C.js";import{T as g}from"./Tooltip-DM4smdD8.js";import"./preload-helper-Dp1pzeXC.js";import"./RechartsWrapper-CqYxhCwe.js";import"./resolveDefaultProps-BxXNlIcp.js";import"./get-DkFe6FfX.js";import"./axisSelectors-BWuQbjYG.js";import"./redux-toolkit.esm-BVLz91Mr.js";import"./index-BCcP4THf.js";import"./index-Y3cvZYhP.js";import"./polarAxisSelectors-CnmbRbS2.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DjXyNMUD.js";import"./index-BGBcoE8z.js";import"./index-CYeH3who.js";import"./renderedTicksSlice-K-1X2j0f.js";import"./index-Z0q_YEAG.js";import"./fillDefinitions-dx86vhil.js";import"./CartesianChart-DbzXeVnr.js";import"./chartDataContext-BXAdyThn.js";import"./CategoricalChart-DaOZywDA.js";import"./CartesianAxis-gb3Q86Pn.js";import"./tags-1ets24TJ.js";import"./Layer-DRo_QJJQ.js";import"./Text-CGwrZlci.js";import"./ZIndexLayer-D8aSAKS1.js";import"./Label-CPvD7v5o.js";import"./types-ps1qSV4B.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./Symbols-DCD_lvgF.js";import"./symbol-C-wFPFxj.js";import"./path-BBMZd4YL.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./once-Cymp7K-m.js";import"./Curve-Bap_O9YQ.js";import"./step-XkKktcZr.js";import"./useAnimationId-B4bjjAC2.js";import"./dataEntryStyles-n-D8Cf0Q.js";import"./ActivePoints-DvQLEGVl.js";import"./Dot-Cug0bPny.js";import"./activeStyles-C3mgvGmO.js";import"./ErrorBarContext-bb6aMmGO.js";import"./SetGraphicalItem-BXCAmgTJ.js";import"./useIsDotOffScreen-BTKNJPX8.js";import"./ActiveShapeUtils-TYirxnrJ.js";import"./useEffectiveDataKey-Bsd4PnGp.js";import"./Cross-BZ3JdhuV.js";import"./Rectangle-D2xL0Rtc.js";import"./util-Dxo8gN5i.js";import"./Sector-y-6Ny_76.js";const Et={component:m,docs:{autodocs:!1}},e={render:()=>{const[r,o]=p.useState("pv");return t.createElement(t.Fragment,null,t.createElement("button",{type:"button",onClick:()=>{o(r==="pv"?"uv":"pv")}},"Change Data Key"),t.createElement(s,{width:"100%",height:"100%"},t.createElement(m,{width:500,height:400,data:c},t.createElement(l,{strokeDasharray:"3 3"}),t.createElement(d,{dataKey:"name"}),t.createElement(y,null),t.createElement(u,null),t.createElement(h,{type:"monotone",dataKey:r,stroke:"#8884d8",activeDot:{r:8}}),t.createElement(g,null))))}},Lt=["ToggleBetweenDataKeys"];var a,i,n;e.parameters={...e.parameters,docs:{...(a=e.parameters)==null?void 0:a.docs,source:{originalSource:`{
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
}`,...(n=(i=e.parameters)==null?void 0:i.docs)==null?void 0:n.source}}};export{e as ToggleBetweenDataKeys,Lt as __namedExportsOrder,Et as default};

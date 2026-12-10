import{r as p,R as t}from"./iframe-w9uUcoNk.js";import{L as m}from"./LineChart-C-JrJg2f.js";import{R as s}from"./zIndexSlice-UMGhMU1y.js";import{p as c}from"./Page-Cj8EiXz7.js";import{C as l}from"./CartesianGrid-DE5Io0SD.js";import{X as d}from"./XAxis-DrqBYEFb.js";import{Y as y}from"./YAxis-3Bp_p2j-.js";import{L as u}from"./Legend-B4GKeMKZ.js";import{L as h}from"./Line-C3HL-hTk.js";import{T as g}from"./Tooltip-B7YsohAK.js";import"./preload-helper-Dp1pzeXC.js";import"./RechartsWrapper-I8DBOn1k.js";import"./resolveDefaultProps-BO6DRmFD.js";import"./get-DkFe6FfX.js";import"./axisSelectors-CrWcjGnA.js";import"./redux-toolkit.esm--0GDSADe.js";import"./index-B4KylwHn.js";import"./index-DRTo_VhI.js";import"./polarAxisSelectors-CCbDytFC.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DjXyNMUD.js";import"./index-CY7fEEMt.js";import"./index-DOCQc40c.js";import"./renderedTicksSlice-B_N4tGjj.js";import"./index-CzvtJJxi.js";import"./fillDefinitions-CZ-PqotW.js";import"./CartesianChart-DdhGzr2z.js";import"./chartDataContext-BlBgw-tK.js";import"./CategoricalChart-DFq0i0FX.js";import"./CartesianAxis-i5K-rFLi.js";import"./tags-1ets24TJ.js";import"./Layer-CWCH9YSe.js";import"./Text-DY3fR77E.js";import"./ZIndexLayer-Cf9xMtBD.js";import"./Label-OnY-iEki.js";import"./types-5fzqhFQ4.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./Symbols-05L-YrEg.js";import"./symbol-D3_668z4.js";import"./path-BBMZd4YL.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./getRadiusAndStrokeWidthFromDot-BxxS9thP.js";import"./Curve-BcloGtXr.js";import"./step-TimuL32p.js";import"./useAnimationId-AW786eAu.js";import"./dataEntryStyles-maROXGfp.js";import"./ActivePoints-9_bHzaYp.js";import"./Dot-CvO78gQA.js";import"./activeStyles-DyUPmDkI.js";import"./ErrorBarContext-DxvRMKO7.js";import"./SetGraphicalItem-BMQyT1Sl.js";import"./ActiveShapeUtils-BsTYqOFc.js";import"./useEffectiveDataKey-UdvR7d2R.js";import"./Cross-CNEVnuvE.js";import"./Rectangle-4itR3b8w.js";import"./util-Dxo8gN5i.js";import"./Sector-BGdi5UMd.js";const Ct={component:m,docs:{autodocs:!1}},e={render:()=>{const[r,o]=p.useState("pv");return t.createElement(t.Fragment,null,t.createElement("button",{type:"button",onClick:()=>{o(r==="pv"?"uv":"pv")}},"Change Data Key"),t.createElement(s,{width:"100%",height:"100%"},t.createElement(m,{width:500,height:400,data:c},t.createElement(l,{strokeDasharray:"3 3"}),t.createElement(d,{dataKey:"name"}),t.createElement(y,null),t.createElement(u,null),t.createElement(h,{type:"monotone",dataKey:r,stroke:"#8884d8",activeDot:{r:8}}),t.createElement(g,null))))}},Et=["ToggleBetweenDataKeys"];var a,i,n;e.parameters={...e.parameters,docs:{...(a=e.parameters)==null?void 0:a.docs,source:{originalSource:`{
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

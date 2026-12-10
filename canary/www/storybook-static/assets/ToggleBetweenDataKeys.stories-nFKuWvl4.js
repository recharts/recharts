import{r as p,R as t}from"./iframe-BzgKEwhb.js";import{L as m}from"./LineChart-B0wRWoFu.js";import{R as s}from"./zIndexSlice-CWAGUkAq.js";import{p as c}from"./Page-Cj8EiXz7.js";import{C as l}from"./CartesianGrid-D_XpccUb.js";import{X as d}from"./XAxis-De6FTZ2y.js";import{Y as y}from"./YAxis-DcuHJEGT.js";import{L as u}from"./Legend-6_Gi--XC.js";import{L as h}from"./Line-C4z58TYp.js";import{T as g}from"./Tooltip-Chnxx9r7.js";import"./preload-helper-Dp1pzeXC.js";import"./RechartsWrapper-DVJr0j6P.js";import"./resolveDefaultProps-CE1_p5bd.js";import"./get-DkFe6FfX.js";import"./axisSelectors-Rszag51z.js";import"./redux-toolkit.esm-D1ndK_cd.js";import"./index-C_4xm7Mp.js";import"./index-FLxcZdvu.js";import"./polarAxisSelectors-BHIxFa51.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DjXyNMUD.js";import"./index-NrMlH5KJ.js";import"./index-CmderH_m.js";import"./renderedTicksSlice-CLT4b79e.js";import"./index-DVvPtIbM.js";import"./fillDefinitions-B96j-4J2.js";import"./CartesianChart-D3CuJ1n9.js";import"./chartDataContext-C8SLl799.js";import"./CategoricalChart-CSSBCepN.js";import"./CartesianAxis-BPnO_eol.js";import"./tags-1ets24TJ.js";import"./Layer-D6M9gH1C.js";import"./Text-B09C92r2.js";import"./ZIndexLayer-Cx3U76Ry.js";import"./Label-CfOV_puI.js";import"./types-zcwJZOiV.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./Symbols-B2BEC6Na.js";import"./symbol-B0m3QoYH.js";import"./path-BBMZd4YL.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./getRadiusAndStrokeWidthFromDot-BBg_JKPb.js";import"./Curve-CbxZBeaH.js";import"./step-ldFD3-jw.js";import"./useAnimationId-CB2saSGJ.js";import"./dataEntryStyles-CG9I44gj.js";import"./ActivePoints-CdwPfVKk.js";import"./Dot-TtvTI-qO.js";import"./activeStyles-DENN3CJP.js";import"./ErrorBarContext-JqEUacO_.js";import"./SetGraphicalItem--9vUxmSu.js";import"./ActiveShapeUtils-D-kmlPHy.js";import"./useEffectiveDataKey-D7pMUO0s.js";import"./Cross-Ie-6erU7.js";import"./Rectangle-C8vFgVPx.js";import"./util-Dxo8gN5i.js";import"./Sector-D3X4FbJa.js";const Ct={component:m,docs:{autodocs:!1}},e={render:()=>{const[r,o]=p.useState("pv");return t.createElement(t.Fragment,null,t.createElement("button",{type:"button",onClick:()=>{o(r==="pv"?"uv":"pv")}},"Change Data Key"),t.createElement(s,{width:"100%",height:"100%"},t.createElement(m,{width:500,height:400,data:c},t.createElement(l,{strokeDasharray:"3 3"}),t.createElement(d,{dataKey:"name"}),t.createElement(y,null),t.createElement(u,null),t.createElement(h,{type:"monotone",dataKey:r,stroke:"#8884d8",activeDot:{r:8}}),t.createElement(g,null))))}},Et=["ToggleBetweenDataKeys"];var a,i,n;e.parameters={...e.parameters,docs:{...(a=e.parameters)==null?void 0:a.docs,source:{originalSource:`{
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

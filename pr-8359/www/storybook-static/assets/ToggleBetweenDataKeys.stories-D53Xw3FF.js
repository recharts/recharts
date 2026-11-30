import{r as p,R as t}from"./iframe-De6ixBlQ.js";import{L as n}from"./LineChart-An4nJ3fp.js";import{R as s}from"./zIndexSlice-CPUpv7mz.js";import{p as c}from"./Page-Cj8EiXz7.js";import{C as l}from"./CartesianGrid--n0EsKh5.js";import{X as d}from"./XAxis-CuocypRp.js";import{Y as y}from"./YAxis-C6sHfNvN.js";import{L as u}from"./Legend-BRxZHfiv.js";import{L as h}from"./Line-CvdyVzUR.js";import{T as g}from"./Tooltip-B-3VXZHB.js";import"./preload-helper-Dp1pzeXC.js";import"./RechartsWrapper-BGaVVsOx.js";import"./resolveDefaultProps-CxtH85yf.js";import"./get-CjriyByo.js";import"./axisSelectors-CIJ_M7Ag.js";import"./redux-toolkit.esm-C6GANHpM.js";import"./index-a7LkD3TA.js";import"./index-COXk3YXK.js";import"./polarAxisSelectors-DKVk6D_7.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-tr8OMB99.js";import"./index-ClmbjtjF.js";import"./index-Ckzvqs9s.js";import"./renderedTicksSlice-B1QMItVY.js";import"./index-BEwZwLoB.js";import"./fillDefinitions-CeYlGS3E.js";import"./CartesianChart-BSKbGFvw.js";import"./chartDataContext-Cks4JwNB.js";import"./CategoricalChart-IrJt1uCU.js";import"./CartesianAxis-D3BxLFpk.js";import"./Layer-CXOHQknq.js";import"./Text-BNoMOoec.js";import"./ZIndexLayer-B70XrTLG.js";import"./Label-CR2EuxdA.js";import"./types-7n56HYB-.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./isBuffer-AZzsDYE7.js";import"./Symbols-kEG3Znr-.js";import"./symbol-CIjqThw7.js";import"./path-BBMZd4YL.js";import"./getUniqPayload-7k8_NsA6.js";import"./uniqBy-DbYN9fc3.js";import"./iteratee-DBHIDl8b.js";import"./isArguments-yB-y1yaH.js";import"./getRadiusAndStrokeWidthFromDot-BsvLm7xT.js";import"./Curve-WaAczhUF.js";import"./step-V-WsPLN1.js";import"./useZoomAwareAnimation-BUEC4QAa.js";import"./dataEntryStyles-D6fFmwbe.js";import"./ActivePoints-BgPGY9lH.js";import"./Dot-DvGQ7gao.js";import"./activeStyles-CWYsPoZO.js";import"./useAnimationId-CacLCVJo.js";import"./ErrorBarContext-f7iQY3YH.js";import"./SetGraphicalItem-CZKnDe4J.js";import"./ActiveShapeUtils-BbzGabfA.js";import"./useEffectiveDataKey-Det62Cri.js";import"./Cross-UsTqut-V.js";import"./Rectangle-CS-BDfMF.js";import"./util-Dxo8gN5i.js";import"./Sector-B_bZzfku.js";const wt={component:n,docs:{autodocs:!1}},e={render:()=>{const[r,o]=p.useState("pv");return t.createElement(t.Fragment,null,t.createElement("button",{type:"button",onClick:()=>{o(r==="pv"?"uv":"pv")}},"Change Data Key"),t.createElement(s,{width:"100%",height:"100%"},t.createElement(n,{width:500,height:400,data:c},t.createElement(l,{strokeDasharray:"3 3"}),t.createElement(d,{dataKey:"name"}),t.createElement(y,null),t.createElement(u,null),t.createElement(h,{type:"monotone",dataKey:r,stroke:"#8884d8",activeDot:{r:8}}),t.createElement(g,null))))}},xt=["ToggleBetweenDataKeys"];var a,i,m;e.parameters={...e.parameters,docs:{...(a=e.parameters)==null?void 0:a.docs,source:{originalSource:`{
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
}`,...(m=(i=e.parameters)==null?void 0:i.docs)==null?void 0:m.source}}};export{e as ToggleBetweenDataKeys,xt as __namedExportsOrder,wt as default};

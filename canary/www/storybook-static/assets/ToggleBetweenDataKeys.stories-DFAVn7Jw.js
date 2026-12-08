import{r as p,R as t}from"./iframe-DZINKfPY.js";import{L as m}from"./LineChart-DvZNji-8.js";import{R as s}from"./zIndexSlice-CFaVavg0.js";import{p as c}from"./Page-Cj8EiXz7.js";import{C as l}from"./CartesianGrid-XnwMG5sb.js";import{X as d}from"./XAxis-CqQUz6SE.js";import{Y as y}from"./YAxis-Bgb9ij7T.js";import{L as u}from"./Legend-CwLZmuyA.js";import{L as h}from"./Line-q5G_hgl5.js";import{T as g}from"./Tooltip-B16pBbIc.js";import"./preload-helper-Dp1pzeXC.js";import"./RechartsWrapper-BUR_mbAO.js";import"./resolveDefaultProps-x2m14igr.js";import"./get-DleaNqK5.js";import"./axisSelectors-BH6mfSLi.js";import"./redux-toolkit.esm-s_TalxOt.js";import"./index-Qs4YxE0o.js";import"./index-Df4IvVd9.js";import"./polarAxisSelectors-BnZAt-6F.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DjXyNMUD.js";import"./index-D0TIAMDo.js";import"./index-fvwtUHQH.js";import"./renderedTicksSlice-kaiLoZE8.js";import"./index-CHouF2X6.js";import"./fillDefinitions-BVZWrUf4.js";import"./CartesianChart-CIwHkm9F.js";import"./chartDataContext-DRlG8uud.js";import"./CategoricalChart-BDXGPVLM.js";import"./CartesianAxis-D-kaDzjn.js";import"./Layer-CfD2Veag.js";import"./Text-D5gzQGih.js";import"./ZIndexLayer-BiHjJTQe.js";import"./Label-BeKYLepr.js";import"./types-D1Qu4GYC.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./tags-DEgQpUev.js";import"./Symbols-B2FvqL9D.js";import"./symbol-fpNLalrN.js";import"./path-BBMZd4YL.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./getRadiusAndStrokeWidthFromDot-X59xC1xQ.js";import"./Curve-C4eU2pjP.js";import"./step-DJZztBOO.js";import"./useZoomAwareAnimation-D_1YHVO0.js";import"./useAnimationId-CoFmrZej.js";import"./dataEntryStyles-sPy5urH7.js";import"./ActivePoints-C3wInPU8.js";import"./Dot-I8h6-HFA.js";import"./activeStyles-5_EzUruF.js";import"./ErrorBarContext-eUAS_jS5.js";import"./SetGraphicalItem-DbD8APbb.js";import"./ActiveShapeUtils-Bb8xpV0p.js";import"./useEffectiveDataKey-CsRoPRzI.js";import"./Cross-BUoQdfuU.js";import"./Rectangle-DHn47sG-.js";import"./util-Dxo8gN5i.js";import"./Sector-CoONKc47.js";const Et={component:m,docs:{autodocs:!1}},e={render:()=>{const[r,o]=p.useState("pv");return t.createElement(t.Fragment,null,t.createElement("button",{type:"button",onClick:()=>{o(r==="pv"?"uv":"pv")}},"Change Data Key"),t.createElement(s,{width:"100%",height:"100%"},t.createElement(m,{width:500,height:400,data:c},t.createElement(l,{strokeDasharray:"3 3"}),t.createElement(d,{dataKey:"name"}),t.createElement(y,null),t.createElement(u,null),t.createElement(h,{type:"monotone",dataKey:r,stroke:"#8884d8",activeDot:{r:8}}),t.createElement(g,null))))}},Lt=["ToggleBetweenDataKeys"];var a,i,n;e.parameters={...e.parameters,docs:{...(a=e.parameters)==null?void 0:a.docs,source:{originalSource:`{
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

import{r as p,R as t}from"./iframe-B3LSQdpQ.js";import{L as m}from"./LineChart-BdTkj1em.js";import{R as s}from"./zIndexSlice-CK00FNt_.js";import{p as c}from"./Page-Cj8EiXz7.js";import{C as l}from"./CartesianGrid-BhnxtSda.js";import{X as d}from"./XAxis-CWy95tc1.js";import{Y as y}from"./YAxis-CLwwTueh.js";import{L as u}from"./Legend-eli-1fA3.js";import{L as h}from"./Line-Dn5jxcG3.js";import{T as g}from"./Tooltip-DV2SB7OK.js";import"./preload-helper-Dp1pzeXC.js";import"./RechartsWrapper-DtkpZqot.js";import"./resolveDefaultProps-dSUr9fDv.js";import"./get-DkFe6FfX.js";import"./axisSelectors-B20kRv58.js";import"./redux-toolkit.esm-Fp8_sSco.js";import"./index-DL9ZzExH.js";import"./index-BVl9XFz5.js";import"./polarAxisSelectors-CJsdd9_1.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DjXyNMUD.js";import"./index-DcTR9D5U.js";import"./index-BiUQOF8R.js";import"./renderedTicksSlice-Bu2khvFw.js";import"./index-DsFs3qvB.js";import"./fillDefinitions-BdMykd36.js";import"./CartesianChart-DiRudRrk.js";import"./chartDataContext-sf_rSMMK.js";import"./CategoricalChart-U6sFsHXS.js";import"./CartesianAxis-DtMdGMb8.js";import"./tags-1ets24TJ.js";import"./Layer-CJiz9fOk.js";import"./Text-BJTf-9vI.js";import"./ZIndexLayer-BkJGoYEE.js";import"./Label-De9GLug1.js";import"./types-D-ZaPEur.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./Symbols-BT6ISPBJ.js";import"./symbol-Ccc2thfI.js";import"./path-BBMZd4YL.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./getRadiusAndStrokeWidthFromDot-DLwB2XSh.js";import"./Curve-CQBXLcXg.js";import"./step-54LS-tX-.js";import"./useAnimationId-C7GtEVaV.js";import"./dataEntryStyles-CNcvic2-.js";import"./ActivePoints-DQAL8kxY.js";import"./Dot-Du0mU9It.js";import"./activeStyles-CffjBx2s.js";import"./ErrorBarContext-69BeR5xv.js";import"./SetGraphicalItem-CUIy5IUX.js";import"./ActiveShapeUtils-CkiS4m_7.js";import"./useEffectiveDataKey-D5ADmrQN.js";import"./Cross-D6fXLH6D.js";import"./Rectangle-C7QtiGbr.js";import"./util-Dxo8gN5i.js";import"./Sector-CZHysBOl.js";const Ct={component:m,docs:{autodocs:!1}},e={render:()=>{const[r,o]=p.useState("pv");return t.createElement(t.Fragment,null,t.createElement("button",{type:"button",onClick:()=>{o(r==="pv"?"uv":"pv")}},"Change Data Key"),t.createElement(s,{width:"100%",height:"100%"},t.createElement(m,{width:500,height:400,data:c},t.createElement(l,{strokeDasharray:"3 3"}),t.createElement(d,{dataKey:"name"}),t.createElement(y,null),t.createElement(u,null),t.createElement(h,{type:"monotone",dataKey:r,stroke:"#8884d8",activeDot:{r:8}}),t.createElement(g,null))))}},Et=["ToggleBetweenDataKeys"];var a,i,n;e.parameters={...e.parameters,docs:{...(a=e.parameters)==null?void 0:a.docs,source:{originalSource:`{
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

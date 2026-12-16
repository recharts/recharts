import{r as p,R as t}from"./iframe-B-uF-wJx.js";import{L as m}from"./LineChart-3G6ofAO9.js";import{R as s}from"./zIndexSlice-BEpRwGy4.js";import{p as c}from"./Page-Cj8EiXz7.js";import{C as l}from"./CartesianGrid-DV6Cwjh4.js";import{X as d}from"./XAxis-Cu_Xva_M.js";import{Y as y}from"./YAxis-BtPoWC3U.js";import{L as u}from"./Legend-C0yZPfjk.js";import{L as h}from"./Line-ButQSfv2.js";import{T as g}from"./Tooltip-DuPkbDJM.js";import"./preload-helper-Dp1pzeXC.js";import"./RechartsWrapper-DcXV51UA.js";import"./resolveDefaultProps-Czughh5j.js";import"./get-DkFe6FfX.js";import"./axisSelectors-R98-G32A.js";import"./redux-toolkit.esm-BTnKKgoa.js";import"./index-BilgLi2K.js";import"./index-CLxsFS5W.js";import"./polarAxisSelectors-BM37Ha8E.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DjXyNMUD.js";import"./index-CY0Kt1Ei.js";import"./index-ClD3C6Me.js";import"./renderedTicksSlice-CRcD_9Kk.js";import"./index-BXP4hkV0.js";import"./fillDefinitions-DinXLPXi.js";import"./CartesianChart-DG_VhSij.js";import"./chartDataContext-BSMA2TOA.js";import"./CategoricalChart-D8GbXIGz.js";import"./CartesianAxis-BR8KsJ_m.js";import"./tags-1ets24TJ.js";import"./Layer-gwH-5kN2.js";import"./Text-Dm286XJw.js";import"./ZIndexLayer-D_65TuzC.js";import"./Label-2MAp4-QO.js";import"./types-BkQw3Fdx.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./Symbols-Cxt4iHYR.js";import"./symbol-Bqs9bgPy.js";import"./path-BBMZd4YL.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./getRadiusAndStrokeWidthFromDot-mXuw_oE7.js";import"./Curve-3Sdhq4cl.js";import"./step-DtjYkQof.js";import"./useAnimationId-0L3ZWOVW.js";import"./dataEntryStyles-BjyICNiQ.js";import"./ActivePoints-DWKC8spC.js";import"./Dot-CQCjlsiE.js";import"./activeStyles-m18c-ocS.js";import"./ErrorBarContext-D6C8IQDU.js";import"./SetGraphicalItem-R4NfKKel.js";import"./ActiveShapeUtils-D0d5oSyD.js";import"./useEffectiveDataKey-B5oGExmp.js";import"./Cross-DTAU6-Ua.js";import"./Rectangle-D8BZZpz4.js";import"./util-Dxo8gN5i.js";import"./Sector-zvFcZziI.js";const Ct={component:m,docs:{autodocs:!1}},e={render:()=>{const[r,o]=p.useState("pv");return t.createElement(t.Fragment,null,t.createElement("button",{type:"button",onClick:()=>{o(r==="pv"?"uv":"pv")}},"Change Data Key"),t.createElement(s,{width:"100%",height:"100%"},t.createElement(m,{width:500,height:400,data:c},t.createElement(l,{strokeDasharray:"3 3"}),t.createElement(d,{dataKey:"name"}),t.createElement(y,null),t.createElement(u,null),t.createElement(h,{type:"monotone",dataKey:r,stroke:"#8884d8",activeDot:{r:8}}),t.createElement(g,null))))}},Et=["ToggleBetweenDataKeys"];var a,i,n;e.parameters={...e.parameters,docs:{...(a=e.parameters)==null?void 0:a.docs,source:{originalSource:`{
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

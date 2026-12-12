import{r as p,R as t}from"./iframe-Cl8ahVzh.js";import{L as m}from"./LineChart-DfBUwjwM.js";import{R as s}from"./zIndexSlice-wGXXZMhr.js";import{p as c}from"./Page-Cj8EiXz7.js";import{C as l}from"./CartesianGrid-_gUlq_ai.js";import{X as d}from"./XAxis-BBLH4e-N.js";import{Y as y}from"./YAxis-Bq1BCDR5.js";import{L as u}from"./Legend-Dp4TyoM2.js";import{L as h}from"./Line-CziizZg0.js";import{T as g}from"./Tooltip-xlbs0XT1.js";import"./preload-helper-Dp1pzeXC.js";import"./RechartsWrapper-DrOP0iCy.js";import"./resolveDefaultProps-Dtt17sD1.js";import"./get-DkFe6FfX.js";import"./axisSelectors-BVR3MIK4.js";import"./redux-toolkit.esm-DQmn9LHK.js";import"./index-0XSO-96B.js";import"./index-CuAgs42p.js";import"./polarAxisSelectors-D4evIT1j.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DjXyNMUD.js";import"./index-BZ0ysW9p.js";import"./index-J29_SwE5.js";import"./renderedTicksSlice-CNK9q0dq.js";import"./index-BI9YfXo3.js";import"./fillDefinitions-CozX01Ls.js";import"./CartesianChart-F1XMJloG.js";import"./chartDataContext-sSAGHY-O.js";import"./CategoricalChart-nyx6s0D7.js";import"./CartesianAxis-B6aMLmTU.js";import"./tags-1ets24TJ.js";import"./Layer-BdKtCQBN.js";import"./Text-Ne_6Fc6s.js";import"./ZIndexLayer-CSqe0lxP.js";import"./Label-CWVszOgI.js";import"./types-Cv2Rthn_.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./Symbols-CytBByR4.js";import"./symbol-CjskKX_U.js";import"./path-BBMZd4YL.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./getRadiusAndStrokeWidthFromDot-BmMUmE9H.js";import"./Curve-CkNahZfS.js";import"./step-CKCVYll_.js";import"./useAnimationId-kw2uBcLp.js";import"./dataEntryStyles-DXlfGFQS.js";import"./ActivePoints--70uDyfw.js";import"./Dot-BIxnMTSP.js";import"./activeStyles-DP6MNN7L.js";import"./ErrorBarContext-BCBEkvtq.js";import"./SetGraphicalItem-IxpxssEk.js";import"./ActiveShapeUtils-B0NxzrzT.js";import"./useEffectiveDataKey-BBlWQMLo.js";import"./Cross-DytAORad.js";import"./Rectangle-B6LPhNlz.js";import"./util-Dxo8gN5i.js";import"./Sector-B98aawjw.js";const Ct={component:m,docs:{autodocs:!1}},e={render:()=>{const[r,o]=p.useState("pv");return t.createElement(t.Fragment,null,t.createElement("button",{type:"button",onClick:()=>{o(r==="pv"?"uv":"pv")}},"Change Data Key"),t.createElement(s,{width:"100%",height:"100%"},t.createElement(m,{width:500,height:400,data:c},t.createElement(l,{strokeDasharray:"3 3"}),t.createElement(d,{dataKey:"name"}),t.createElement(y,null),t.createElement(u,null),t.createElement(h,{type:"monotone",dataKey:r,stroke:"#8884d8",activeDot:{r:8}}),t.createElement(g,null))))}},Et=["ToggleBetweenDataKeys"];var a,i,n;e.parameters={...e.parameters,docs:{...(a=e.parameters)==null?void 0:a.docs,source:{originalSource:`{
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

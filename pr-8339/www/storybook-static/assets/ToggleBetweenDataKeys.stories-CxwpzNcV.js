import{r as p,R as t}from"./iframe-3Il-6EKV.js";import{L as n}from"./LineChart-Ddigv07F.js";import{R as s}from"./zIndexSlice-R2GrKf5v.js";import{p as c}from"./Page-Cj8EiXz7.js";import{C as l}from"./CartesianGrid-6XOmWfCo.js";import{X as d}from"./XAxis-DmILM4Ke.js";import{Y as y}from"./YAxis-DZOjuUN1.js";import{L as u}from"./Legend-CXTpRX7V.js";import{L as h}from"./Line-C5lsXyt_.js";import{T as g}from"./Tooltip-DO-LWmLv.js";import"./preload-helper-Dp1pzeXC.js";import"./RechartsWrapper-s6Vs5Xpk.js";import"./resolveDefaultProps-DWr6cYN1.js";import"./get-CjriyByo.js";import"./axisSelectors-DCnWkJVk.js";import"./redux-toolkit.esm-Dgg6qtSz.js";import"./index-BVF0kXHx.js";import"./index-1nXePcyN.js";import"./polarAxisSelectors-fwlxABjh.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-BAKTnjax.js";import"./index-ci5i4wie.js";import"./index-WxTRzxAc.js";import"./renderedTicksSlice-CNgYWrGR.js";import"./index-COioUcWp.js";import"./fillDefinitions-DSzXNzWY.js";import"./CartesianChart-DX5gv-no.js";import"./chartDataContext-CqchZXTT.js";import"./CategoricalChart-DYbGd5bt.js";import"./CartesianAxis-D5Q1qJ6n.js";import"./Layer-Dxbn270H.js";import"./Text-DypPSdGW.js";import"./ZIndexLayer-DbqtyGyr.js";import"./Label-BleBNECW.js";import"./types-BeYmPwAQ.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./isBuffer-AZzsDYE7.js";import"./Symbols-BEmpWtmF.js";import"./symbol-jiS3uqEh.js";import"./path-BBMZd4YL.js";import"./getUniqPayload-BTRW8uzr.js";import"./uniqBy-BaC169Ne.js";import"./iteratee-BXEZbglb.js";import"./isArguments-yB-y1yaH.js";import"./getRadiusAndStrokeWidthFromDot-DfVwrxvI.js";import"./Curve-BCv1reWL.js";import"./step-DGQmTggn.js";import"./dataEntryStyles-Ys591qFx.js";import"./ActivePoints-CsIXbrkR.js";import"./Dot-BiGnivZU.js";import"./activeStyles-CnXixr5S.js";import"./useAnimationId-C9nBTiBH.js";import"./ErrorBarContext-DOK4A7u1.js";import"./SetGraphicalItem-B3UvekQK.js";import"./ActiveShapeUtils-DMxtnaFo.js";import"./useEffectiveDataKey-C0cx-fvf.js";import"./Cross-BDEgPzRI.js";import"./Rectangle-DK2SP0z9.js";import"./util-Dxo8gN5i.js";import"./Sector-W3gj33zU.js";const Lt={component:n,docs:{autodocs:!1}},e={render:()=>{const[r,o]=p.useState("pv");return t.createElement(t.Fragment,null,t.createElement("button",{type:"button",onClick:()=>{o(r==="pv"?"uv":"pv")}},"Change Data Key"),t.createElement(s,{width:"100%",height:"100%"},t.createElement(n,{width:500,height:400,data:c},t.createElement(l,{strokeDasharray:"3 3"}),t.createElement(d,{dataKey:"name"}),t.createElement(y,null),t.createElement(u,null),t.createElement(h,{type:"monotone",dataKey:r,stroke:"#8884d8",activeDot:{r:8}}),t.createElement(g,null))))}},wt=["ToggleBetweenDataKeys"];var a,i,m;e.parameters={...e.parameters,docs:{...(a=e.parameters)==null?void 0:a.docs,source:{originalSource:`{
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

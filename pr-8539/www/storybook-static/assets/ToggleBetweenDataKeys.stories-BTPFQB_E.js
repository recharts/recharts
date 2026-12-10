import{r as p,R as t}from"./iframe-ldjPnwNq.js";import{L as m}from"./LineChart-BrQVnEPs.js";import{R as s}from"./zIndexSlice-CWQVzUn_.js";import{p as c}from"./Page-Cj8EiXz7.js";import{C as l}from"./CartesianGrid-BPpO0qE_.js";import{X as d}from"./XAxis-CCF_5ISb.js";import{Y as y}from"./YAxis-v_ILPV-j.js";import{L as u}from"./Legend-ChZ2aB-1.js";import{L as h}from"./Line-DMBiomki.js";import{T as g}from"./Tooltip-CW-oBC_a.js";import"./preload-helper-Dp1pzeXC.js";import"./RechartsWrapper-Ba7cQe77.js";import"./resolveDefaultProps-DW9HruWU.js";import"./get-DkFe6FfX.js";import"./axisSelectors-CFI8MmCU.js";import"./redux-toolkit.esm-DtO8tgaf.js";import"./index-Dh90MEeP.js";import"./index-CnU6H8kL.js";import"./polarAxisSelectors-i1qbfnA6.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DjXyNMUD.js";import"./index-CxtBWinF.js";import"./index-wfjthjH1.js";import"./renderedTicksSlice-BSRKYl-a.js";import"./index-CBfr3y_q.js";import"./fillDefinitions-Dc0Kj2qs.js";import"./CartesianChart-C7vC4TdO.js";import"./chartDataContext-qoYZSvFz.js";import"./CategoricalChart-BvxC1sVT.js";import"./CartesianAxis-BWC08kmg.js";import"./tags-1ets24TJ.js";import"./Layer-QFGgiNib.js";import"./Text-nxFVkRxN.js";import"./ZIndexLayer-BeBUciP3.js";import"./Label-D8LhKZx9.js";import"./types-BUFIA0AC.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./Symbols--cqTL8Yj.js";import"./symbol-CW74eO6a.js";import"./path-BBMZd4YL.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./getRadiusAndStrokeWidthFromDot-K_SjO8Yk.js";import"./Curve-CgmxUmQT.js";import"./step-C7IFWB76.js";import"./useAnimationId-DYwXXcKC.js";import"./dataEntryStyles-c-ww71Vp.js";import"./ActivePoints-DGhu5a-3.js";import"./Dot-j4MArDmQ.js";import"./activeStyles-DbcIcb2v.js";import"./ErrorBarContext-NpFihdG5.js";import"./SetGraphicalItem-DhMgD5cS.js";import"./ActiveShapeUtils--FEi1-7u.js";import"./useEffectiveDataKey-CVhXjqrT.js";import"./Cross-TA5rWFvt.js";import"./Rectangle-D2mMPccL.js";import"./util-Dxo8gN5i.js";import"./Sector-B6LgW1Qs.js";const Ct={component:m,docs:{autodocs:!1}},e={render:()=>{const[r,o]=p.useState("pv");return t.createElement(t.Fragment,null,t.createElement("button",{type:"button",onClick:()=>{o(r==="pv"?"uv":"pv")}},"Change Data Key"),t.createElement(s,{width:"100%",height:"100%"},t.createElement(m,{width:500,height:400,data:c},t.createElement(l,{strokeDasharray:"3 3"}),t.createElement(d,{dataKey:"name"}),t.createElement(y,null),t.createElement(u,null),t.createElement(h,{type:"monotone",dataKey:r,stroke:"#8884d8",activeDot:{r:8}}),t.createElement(g,null))))}},Et=["ToggleBetweenDataKeys"];var a,i,n;e.parameters={...e.parameters,docs:{...(a=e.parameters)==null?void 0:a.docs,source:{originalSource:`{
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

import{r as p,R as t}from"./iframe-CqPV2Tyq.js";import{L as m}from"./LineChart-BXNtSL9m.js";import{R as s}from"./zIndexSlice-O3QGWWMf.js";import{p as c}from"./Page-Cj8EiXz7.js";import{C as l}from"./CartesianGrid-CGCcz5Q5.js";import{X as d}from"./XAxis-B9cMhATV.js";import{Y as y}from"./YAxis-DfVeoy15.js";import{L as u}from"./Legend-BbNET9bX.js";import{L as h}from"./Line-BbVv__wh.js";import{T as g}from"./Tooltip-JvVxY8Tn.js";import"./preload-helper-Dp1pzeXC.js";import"./RechartsWrapper-CNyzlz3h.js";import"./resolveDefaultProps-gjMdEily.js";import"./get-DkFe6FfX.js";import"./axisSelectors-Jhv_XqmM.js";import"./redux-toolkit.esm-B3z6cWeT.js";import"./index-D_Q2XeCQ.js";import"./index-DE-ZQC7t.js";import"./polarAxisSelectors-DxKhyATF.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DjXyNMUD.js";import"./index-XB-vK-oZ.js";import"./index-CcF9kbm7.js";import"./renderedTicksSlice-ttIgFtmj.js";import"./index-CzyPUHf3.js";import"./fillDefinitions-DFHzZppa.js";import"./CartesianChart-DatPIPDQ.js";import"./chartDataContext-B_9Ff40A.js";import"./CategoricalChart-BJU9YpiL.js";import"./CartesianAxis-BDYL--XL.js";import"./tags-1ets24TJ.js";import"./Layer-UDvDtKpB.js";import"./Text-CCs1SfUo.js";import"./ZIndexLayer-Dmmu16FV.js";import"./Label-DKrW96wM.js";import"./types-D8BYeHTA.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./Symbols-LIK1cFrB.js";import"./symbol-IKFsiG9o.js";import"./path-BBMZd4YL.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./getRadiusAndStrokeWidthFromDot-So0Cn4JI.js";import"./Curve-2UyjlI20.js";import"./step-DbeOjWgv.js";import"./useAnimationId-C4slUqJ8.js";import"./dataEntryStyles-CoNjy46n.js";import"./ActivePoints-B9FjL39k.js";import"./Dot-DtppiAxU.js";import"./activeStyles-CbvyKV33.js";import"./ErrorBarContext-DdwFP5Ye.js";import"./SetGraphicalItem-AEzuk5Ff.js";import"./ActiveShapeUtils-BviyHGCr.js";import"./useEffectiveDataKey-D4BpfoUQ.js";import"./Cross-B73nuqDR.js";import"./Rectangle-CXa-DRnL.js";import"./util-Dxo8gN5i.js";import"./Sector-DJstgniN.js";const Ct={component:m,docs:{autodocs:!1}},e={render:()=>{const[r,o]=p.useState("pv");return t.createElement(t.Fragment,null,t.createElement("button",{type:"button",onClick:()=>{o(r==="pv"?"uv":"pv")}},"Change Data Key"),t.createElement(s,{width:"100%",height:"100%"},t.createElement(m,{width:500,height:400,data:c},t.createElement(l,{strokeDasharray:"3 3"}),t.createElement(d,{dataKey:"name"}),t.createElement(y,null),t.createElement(u,null),t.createElement(h,{type:"monotone",dataKey:r,stroke:"#8884d8",activeDot:{r:8}}),t.createElement(g,null))))}},Et=["ToggleBetweenDataKeys"];var a,i,n;e.parameters={...e.parameters,docs:{...(a=e.parameters)==null?void 0:a.docs,source:{originalSource:`{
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

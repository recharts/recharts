import{r as p,R as t}from"./iframe-Bk2FBlBy.js";import{L as n}from"./LineChart-C6_XFx92.js";import{R as s}from"./zIndexSlice-tCGZcXQA.js";import{p as c}from"./Page-Cj8EiXz7.js";import{C as l}from"./CartesianGrid-DjibNOU9.js";import{X as d}from"./XAxis-ClGWNf0X.js";import{Y as y}from"./YAxis-CrBTz1cM.js";import{L as u}from"./Legend-CIoSioBm.js";import{L as h}from"./Line-DWi00_Ou.js";import{T as g}from"./Tooltip-BT_RX3XY.js";import"./preload-helper-Dp1pzeXC.js";import"./RechartsWrapper-DQKq1xY_.js";import"./resolveDefaultProps-DFh6EgsU.js";import"./get-CjriyByo.js";import"./axisSelectors-DBBdI7-R.js";import"./redux-toolkit.esm-DAEps62D.js";import"./index-Brn0fDV-.js";import"./index-Dl6OZ8wd.js";import"./polarAxisSelectors-GfAITIDl.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-vbCcIHW7.js";import"./index-DC5iq4Ck.js";import"./index-Dhu7JZ85.js";import"./renderedTicksSlice-C71eb6yW.js";import"./index-BoS9pkYc.js";import"./fillDefinitions-BIvmW3H-.js";import"./CartesianChart-B7YMzi3b.js";import"./chartDataContext-B2uQtcqR.js";import"./CategoricalChart-D1qGgNKu.js";import"./CartesianAxis-B5eioDlB.js";import"./Layer-ENrpujxh.js";import"./Text-CvXm66kV.js";import"./ZIndexLayer-wWIZ3VAd.js";import"./Label-DfN9jVPU.js";import"./types-D1nXLJSd.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./isBuffer-AZzsDYE7.js";import"./Symbols-CxWsvbir.js";import"./symbol-D9wHgR8M.js";import"./path-BBMZd4YL.js";import"./getUniqPayload-TLUz65Qy.js";import"./uniqBy-C0r1xD3w.js";import"./iteratee-B4KXBB42.js";import"./isArguments-yB-y1yaH.js";import"./getRadiusAndStrokeWidthFromDot-DUpnWkkr.js";import"./Curve-BzoFAxw2.js";import"./step-DfX3Ea8K.js";import"./dataEntryStyles-BtlvDkz2.js";import"./ActivePoints-AMOp_uLg.js";import"./Dot-C1VC8vBE.js";import"./activeStyles-DZGUfmOO.js";import"./useAnimationId-C3bFKbx1.js";import"./ErrorBarContext-O05jMPK8.js";import"./SetGraphicalItem-DBfhrUx9.js";import"./ActiveShapeUtils-BTzHk83r.js";import"./useEffectiveDataKey-B6FamOhR.js";import"./Cross-Bdm2O57H.js";import"./Rectangle-BfyDzSq1.js";import"./util-Dxo8gN5i.js";import"./Sector-D7EPjuy8.js";const Lt={component:n,docs:{autodocs:!1}},e={render:()=>{const[r,o]=p.useState("pv");return t.createElement(t.Fragment,null,t.createElement("button",{type:"button",onClick:()=>{o(r==="pv"?"uv":"pv")}},"Change Data Key"),t.createElement(s,{width:"100%",height:"100%"},t.createElement(n,{width:500,height:400,data:c},t.createElement(l,{strokeDasharray:"3 3"}),t.createElement(d,{dataKey:"name"}),t.createElement(y,null),t.createElement(u,null),t.createElement(h,{type:"monotone",dataKey:r,stroke:"#8884d8",activeDot:{r:8}}),t.createElement(g,null))))}},wt=["ToggleBetweenDataKeys"];var a,i,m;e.parameters={...e.parameters,docs:{...(a=e.parameters)==null?void 0:a.docs,source:{originalSource:`{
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

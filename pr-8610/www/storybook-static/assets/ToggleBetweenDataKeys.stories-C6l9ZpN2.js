import{r as p,R as t}from"./iframe-BQKUQBRr.js";import{L as m}from"./LineChart-sBKU6zAp.js";import{R as s}from"./zIndexSlice-cgrxxEE0.js";import{p as c}from"./Page-Cj8EiXz7.js";import{C as l}from"./CartesianGrid-eVsO8iAB.js";import{X as d}from"./XAxis-BWHRPopI.js";import{Y as y}from"./YAxis-BEAvMFwu.js";import{L as u}from"./Legend-D-YYyD-W.js";import{L as h}from"./Line-DUXHTlBq.js";import{T as g}from"./Tooltip-BLBqDVtu.js";import"./preload-helper-Dp1pzeXC.js";import"./RechartsWrapper-CLL0bacI.js";import"./resolveDefaultProps-DnGLZXk8.js";import"./get-DkFe6FfX.js";import"./axisSelectors-Cs0RZMpP.js";import"./redux-toolkit.esm-Dhl7-g4R.js";import"./index-D-AWhft_.js";import"./index-D0tiVMZS.js";import"./polarAxisSelectors-CdhMHOgg.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DjXyNMUD.js";import"./index-DTvAmmd9.js";import"./index-DxEYA_dZ.js";import"./renderedTicksSlice-Dw7HEx0w.js";import"./index-CGOnF6t6.js";import"./fillDefinitions-BLuGGfHc.js";import"./CartesianChart-BL2-bj8Z.js";import"./chartDataContext-BPrQEp6M.js";import"./CategoricalChart-qSsJZGDs.js";import"./CartesianAxis-B_AwBNdk.js";import"./tags-1ets24TJ.js";import"./Layer-7eIAYeNB.js";import"./Text-D0qaqy31.js";import"./ZIndexLayer-BVFRCDop.js";import"./Label-9xj3NMQq.js";import"./types-PmyWxycK.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./Symbols-BW1POkEF.js";import"./symbol-N0nbrJGg.js";import"./path-BBMZd4YL.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./getRadiusAndStrokeWidthFromDot-BZGobZ4f.js";import"./Curve-CdkFaOey.js";import"./step-B0SOC6W9.js";import"./useAnimationId-Y4BAcTu2.js";import"./dataEntryStyles-wY4UcvXh.js";import"./ActivePoints-DOkltuuW.js";import"./Dot-CDYRYjJG.js";import"./activeStyles-BKT1e8hi.js";import"./ErrorBarContext-CyssqYyv.js";import"./SetGraphicalItem-CCk5tv3-.js";import"./ActiveShapeUtils-BYrUODOI.js";import"./useEffectiveDataKey-DLEX0Y9K.js";import"./Cross-CfOOiI2m.js";import"./Rectangle-pu_iECuk.js";import"./util-Dxo8gN5i.js";import"./Sector-Ds9QxtTx.js";const Ct={component:m,docs:{autodocs:!1}},e={render:()=>{const[r,o]=p.useState("pv");return t.createElement(t.Fragment,null,t.createElement("button",{type:"button",onClick:()=>{o(r==="pv"?"uv":"pv")}},"Change Data Key"),t.createElement(s,{width:"100%",height:"100%"},t.createElement(m,{width:500,height:400,data:c},t.createElement(l,{strokeDasharray:"3 3"}),t.createElement(d,{dataKey:"name"}),t.createElement(y,null),t.createElement(u,null),t.createElement(h,{type:"monotone",dataKey:r,stroke:"#8884d8",activeDot:{r:8}}),t.createElement(g,null))))}},Et=["ToggleBetweenDataKeys"];var a,i,n;e.parameters={...e.parameters,docs:{...(a=e.parameters)==null?void 0:a.docs,source:{originalSource:`{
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

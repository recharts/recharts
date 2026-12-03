import{r as p,R as t}from"./iframe-B_NmAODX.js";import{L as n}from"./LineChart-YUBNbRnu.js";import{R as s}from"./zIndexSlice-ClRJZ3Mt.js";import{p as c}from"./Page-Cj8EiXz7.js";import{C as l}from"./CartesianGrid-BFwJZLcy.js";import{X as d}from"./XAxis-CcXOGxhd.js";import{Y as y}from"./YAxis-Co9zJmRx.js";import{L as u}from"./Legend--RFWkBB7.js";import{L as h}from"./Line-DD7O_9Bn.js";import{T as g}from"./Tooltip-DkGcXnvu.js";import"./preload-helper-Dp1pzeXC.js";import"./RechartsWrapper-BEpoXhiC.js";import"./resolveDefaultProps-Dk4uZvN4.js";import"./get-cmkoey9f.js";import"./axisSelectors-SV2IKpms.js";import"./redux-toolkit.esm-BBBcIDzG.js";import"./index-B-Gs1CZ-.js";import"./index-CPJTj4mT.js";import"./polarAxisSelectors-ChBMfYOY.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-73QvUf73.js";import"./index-D-3roin6.js";import"./index-DENQp1kg.js";import"./renderedTicksSlice-DNNdiXWj.js";import"./index-yaJk9E-N.js";import"./fillDefinitions-w-Y0wSDQ.js";import"./CartesianChart-BPbP_yBa.js";import"./chartDataContext-D2D7aX4n.js";import"./CategoricalChart-BuV-yIqY.js";import"./CartesianAxis-Bw61PZO-.js";import"./Layer-BEMo-E78.js";import"./Text-1l6lXAfF.js";import"./ZIndexLayer-BQu19ELK.js";import"./Label-BJsND3OJ.js";import"./types--ZMhxn0l.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./isBuffer-4us00J3R.js";import"./Symbols-DlHKEV7_.js";import"./symbol-GjD_mDXz.js";import"./path-BBMZd4YL.js";import"./getUniqPayload-DgrJzGjY.js";import"./uniqBy-B8PxYBKO.js";import"./iteratee-zyndTKxM.js";import"./isArguments-D_mRQkS-.js";import"./getRadiusAndStrokeWidthFromDot-DZQ0qFJq.js";import"./Curve-Dpa6MVyB.js";import"./step-8LPK0Qfu.js";import"./useZoomAwareAnimation-CkhF_NyA.js";import"./dataEntryStyles-CiwmXCqG.js";import"./ActivePoints-DTsJYmMu.js";import"./Dot-CUiZViY2.js";import"./activeStyles-BWi4cPw7.js";import"./useAnimationId-Dd8zO8vN.js";import"./ErrorBarContext-BF79HnbU.js";import"./SetGraphicalItem-BIfHOcTv.js";import"./ActiveShapeUtils-B8KYFem6.js";import"./useEffectiveDataKey-CrzFZ-dC.js";import"./Cross-CBN2H2e4.js";import"./Rectangle-_Ag5h-uk.js";import"./util-Dxo8gN5i.js";import"./Sector-7B9LtJvk.js";const wt={component:n,docs:{autodocs:!1}},e={render:()=>{const[r,o]=p.useState("pv");return t.createElement(t.Fragment,null,t.createElement("button",{type:"button",onClick:()=>{o(r==="pv"?"uv":"pv")}},"Change Data Key"),t.createElement(s,{width:"100%",height:"100%"},t.createElement(n,{width:500,height:400,data:c},t.createElement(l,{strokeDasharray:"3 3"}),t.createElement(d,{dataKey:"name"}),t.createElement(y,null),t.createElement(u,null),t.createElement(h,{type:"monotone",dataKey:r,stroke:"#8884d8",activeDot:{r:8}}),t.createElement(g,null))))}},xt=["ToggleBetweenDataKeys"];var a,i,m;e.parameters={...e.parameters,docs:{...(a=e.parameters)==null?void 0:a.docs,source:{originalSource:`{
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

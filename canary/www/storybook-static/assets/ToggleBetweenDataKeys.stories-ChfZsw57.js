import{r as p,R as t}from"./iframe-BaYJx1MN.js";import{L as n}from"./LineChart-qQm64qMr.js";import{R as s}from"./zIndexSlice-C_8TXGGF.js";import{p as c}from"./Page-Cj8EiXz7.js";import{C as l}from"./CartesianGrid-Bxeg8Ubl.js";import{X as d}from"./XAxis-Cc-C8TEq.js";import{Y as y}from"./YAxis-C1N7zIs2.js";import{L as u}from"./Legend-CYFUQb0L.js";import{L as h}from"./Line-BH35wj7U.js";import{T as g}from"./Tooltip-D1t2e3Qz.js";import"./preload-helper-Dp1pzeXC.js";import"./RechartsWrapper-CIAYeDMC.js";import"./resolveDefaultProps-4h9DXR8m.js";import"./get-cmkoey9f.js";import"./axisSelectors-DgZOqvvO.js";import"./redux-toolkit.esm-DSG5goBG.js";import"./index-BDXd3Fph.js";import"./index-BP5AlJBz.js";import"./polarAxisSelectors-Bg2SOjeJ.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-D3YKohUA.js";import"./index-6NR78tZR.js";import"./index-4nzt0tdo.js";import"./renderedTicksSlice-BYr-OZk1.js";import"./index-P_yhpUNR.js";import"./fillDefinitions-Ahp2Bd22.js";import"./CartesianChart-GMxhAJoC.js";import"./chartDataContext-DTIIYxs6.js";import"./CategoricalChart-DlQd5OFG.js";import"./CartesianAxis-CpFMre2R.js";import"./Layer-_O9Bp6nY.js";import"./Text-DqWSOCFS.js";import"./ZIndexLayer-B5ECna8q.js";import"./Label-iorzfIP_.js";import"./types-lsSlN2qx.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./isBuffer-4us00J3R.js";import"./Symbols-nBWjqsHZ.js";import"./symbol-BCafST5C.js";import"./path-BBMZd4YL.js";import"./getUniqPayload-D-eW9o-0.js";import"./uniqBy-sKxZ-NeZ.js";import"./iteratee-D4zkJ7ds.js";import"./isArguments-D_mRQkS-.js";import"./getRadiusAndStrokeWidthFromDot-DqkvAwbN.js";import"./Curve-FdqNosqW.js";import"./step-CvP1niW3.js";import"./useZoomAwareAnimation-CqMhKY1Q.js";import"./dataEntryStyles-DetW9Iov.js";import"./ActivePoints-E-gE5fKD.js";import"./Dot-BLYiP3I1.js";import"./activeStyles-Chc45t2_.js";import"./useAnimationId-CxgSBn0H.js";import"./ErrorBarContext-BoikVv-J.js";import"./SetGraphicalItem-DJvoUFS4.js";import"./ActiveShapeUtils-DhWrFlLr.js";import"./useEffectiveDataKey-cYwL_QdQ.js";import"./Cross-Buzbi_lu.js";import"./Rectangle-BtvqD-nw.js";import"./util-Dxo8gN5i.js";import"./Sector-Cvdo5_yB.js";const wt={component:n,docs:{autodocs:!1}},e={render:()=>{const[r,o]=p.useState("pv");return t.createElement(t.Fragment,null,t.createElement("button",{type:"button",onClick:()=>{o(r==="pv"?"uv":"pv")}},"Change Data Key"),t.createElement(s,{width:"100%",height:"100%"},t.createElement(n,{width:500,height:400,data:c},t.createElement(l,{strokeDasharray:"3 3"}),t.createElement(d,{dataKey:"name"}),t.createElement(y,null),t.createElement(u,null),t.createElement(h,{type:"monotone",dataKey:r,stroke:"#8884d8",activeDot:{r:8}}),t.createElement(g,null))))}},xt=["ToggleBetweenDataKeys"];var a,i,m;e.parameters={...e.parameters,docs:{...(a=e.parameters)==null?void 0:a.docs,source:{originalSource:`{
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

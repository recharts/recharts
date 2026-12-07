import{r as p,R as t}from"./iframe-DfLrRbC6.js";import{L as n}from"./LineChart-B574fPoD.js";import{R as s}from"./zIndexSlice-DfzaucB6.js";import{p as c}from"./Page-Cj8EiXz7.js";import{C as l}from"./CartesianGrid-DCM2vYeR.js";import{X as d}from"./XAxis-BQWzMOrM.js";import{Y as y}from"./YAxis-QfagbZl4.js";import{L as u}from"./Legend-nBbQke9K.js";import{L as h}from"./Line-CauIhSBc.js";import{T as g}from"./Tooltip-DPECnqv0.js";import"./preload-helper-Dp1pzeXC.js";import"./RechartsWrapper-XJXasRbC.js";import"./resolveDefaultProps-C28Dij1e.js";import"./get-cmkoey9f.js";import"./axisSelectors-BWiGedLH.js";import"./redux-toolkit.esm-CPEnOpkr.js";import"./index-BaBFqHdY.js";import"./index-BiofaY3y.js";import"./polarAxisSelectors-CFeSFUUM.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-BsGZqnRm.js";import"./index-B1nzFQ7s.js";import"./index-0Bc8dhXK.js";import"./renderedTicksSlice-CGGJjLUj.js";import"./index-B02fm4KZ.js";import"./fillDefinitions-CSdVM3up.js";import"./CartesianChart-DK-tcUlS.js";import"./chartDataContext-yLVUs2bk.js";import"./CategoricalChart-DVUOXdIR.js";import"./CartesianAxis-BAZT6z2n.js";import"./Layer-CF3Gn38g.js";import"./Text-BX7Aii3G.js";import"./ZIndexLayer-BwilxKxZ.js";import"./Label-Bpk2s3id.js";import"./types-DqbLoKLG.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./isBuffer-4us00J3R.js";import"./Symbols-BkfLL8Fj.js";import"./symbol-DinY8aEz.js";import"./path-BBMZd4YL.js";import"./getUniqPayload-CckZmknc.js";import"./uniqBy-G6Nlzo7j.js";import"./iteratee-Bgf9h9uz.js";import"./isArguments-D_mRQkS-.js";import"./getRadiusAndStrokeWidthFromDot-9bhvLjQp.js";import"./Curve-CL6wIYOU.js";import"./step-C2F3ur13.js";import"./useZoomAwareAnimation-CNxSXd8z.js";import"./dataEntryStyles-BFeqIjQc.js";import"./ActivePoints-TTVZuTbR.js";import"./Dot-CmgMFv9-.js";import"./activeStyles-BVvUOYuU.js";import"./useAnimationId-B2oCr5Qy.js";import"./ErrorBarContext-CCkw_6EW.js";import"./SetGraphicalItem-Bbh3b_3I.js";import"./ActiveShapeUtils-DaU8--Ze.js";import"./useEffectiveDataKey-DYs2_4b0.js";import"./Cross-KPXCW_85.js";import"./Rectangle-aRGgLDXT.js";import"./util-Dxo8gN5i.js";import"./Sector-D4mUNyxh.js";const wt={component:n,docs:{autodocs:!1}},e={render:()=>{const[r,o]=p.useState("pv");return t.createElement(t.Fragment,null,t.createElement("button",{type:"button",onClick:()=>{o(r==="pv"?"uv":"pv")}},"Change Data Key"),t.createElement(s,{width:"100%",height:"100%"},t.createElement(n,{width:500,height:400,data:c},t.createElement(l,{strokeDasharray:"3 3"}),t.createElement(d,{dataKey:"name"}),t.createElement(y,null),t.createElement(u,null),t.createElement(h,{type:"monotone",dataKey:r,stroke:"#8884d8",activeDot:{r:8}}),t.createElement(g,null))))}},xt=["ToggleBetweenDataKeys"];var a,i,m;e.parameters={...e.parameters,docs:{...(a=e.parameters)==null?void 0:a.docs,source:{originalSource:`{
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

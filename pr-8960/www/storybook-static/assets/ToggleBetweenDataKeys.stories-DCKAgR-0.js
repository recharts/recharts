import{r as p,R as t}from"./iframe-DJbhjPvq.js";import{L as n}from"./LineChart-BGMF6UN7.js";import{R as s}from"./zIndexSlice-CFrAguTh.js";import{p as c}from"./Page-Cj8EiXz7.js";import{C as l}from"./CartesianGrid-Dyn3DK92.js";import{X as d}from"./XAxis-CxRo1I_2.js";import{Y as y}from"./YAxis-Cw9xebq3.js";import{L as u}from"./Legend-Db1RCtSS.js";import{L as h}from"./Line-HZx4xG67.js";import{T as g}from"./Tooltip-Ckwjnz5O.js";import"./preload-helper-Dp1pzeXC.js";import"./RechartsWrapper-D1x_j8ZY.js";import"./resolveDefaultProps-DcZ_95qM.js";import"./get-DkFe6FfX.js";import"./axisSelectors-OQZrqNTN.js";import"./redux-toolkit.esm-DUNsbCnr.js";import"./index-DgBQ0NU4.js";import"./index-D5Sk5MgU.js";import"./viewport-By60vb6z.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-Dlnc71xB.js";import"./index-CKNFr0BT.js";import"./index-BT3NaH8h.js";import"./renderedTicksSlice-C_au7PX5.js";import"./index-DJtEKyra.js";import"./fillDefinitions-mQtGZLpx.js";import"./CartesianChart-Cb5HN5F4.js";import"./chartDataContext-KTjdwb23.js";import"./CategoricalChart-Bs2cAgtr.js";import"./getTicks-Cl0ZJQZo.js";import"./Text-Gf2dcKTK.js";import"./ZIndexLayer-0mnm_idR.js";import"./CartesianAxis-B3nENN_s.js";import"./tags-1ets24TJ.js";import"./Layer-DAZ7KzAZ.js";import"./Label-DEqc5ZgL.js";import"./types-beW9__6A.js";import"./zoomAnimationRegistry-BcWHfz9H.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./Symbols-r4t_PFjo.js";import"./symbol-DglkOnBc.js";import"./path-BBMZd4YL.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./once-Cymp7K-m.js";import"./Curve-DACTxFJZ.js";import"./step-CofvfgXS.js";import"./useAnimationId-uaNdQCag.js";import"./dataEntryStyles-BQkbalEF.js";import"./ActivePoints-Byy0apiy.js";import"./Dot-BoJbWOdN.js";import"./activeStyles-BtohoqKr.js";import"./ErrorBarContext-CaWe7WO7.js";import"./SetGraphicalItem-DRQgmBm7.js";import"./useIsDotOffScreen-CcITsn56.js";import"./ActiveShapeUtils-D2ND4Wq8.js";import"./useEffectiveDataKey-CMJJ0yUW.js";import"./Cross-XuCHjRcE.js";import"./Rectangle-DptOoUtR.js";import"./util-Dxo8gN5i.js";import"./Sector-BDMnF3Nz.js";const wt={component:n,docs:{autodocs:!1}},e={render:()=>{const[r,o]=p.useState("pv");return t.createElement(t.Fragment,null,t.createElement("button",{type:"button",onClick:()=>{o(r==="pv"?"uv":"pv")}},"Change Data Key"),t.createElement(s,{width:"100%",height:"100%"},t.createElement(n,{width:500,height:400,data:c},t.createElement(l,{strokeDasharray:"3 3"}),t.createElement(d,{dataKey:"name"}),t.createElement(y,null),t.createElement(u,null),t.createElement(h,{type:"monotone",dataKey:r,stroke:"#8884d8",activeDot:{r:8}}),t.createElement(g,null))))}},xt=["ToggleBetweenDataKeys"];var a,i,m;e.parameters={...e.parameters,docs:{...(a=e.parameters)==null?void 0:a.docs,source:{originalSource:`{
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

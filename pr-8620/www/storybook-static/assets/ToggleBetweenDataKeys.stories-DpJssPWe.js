import{r as p,R as t}from"./iframe-finb0C64.js";import{L as m}from"./LineChart-CgLrdiFV.js";import{R as s}from"./zIndexSlice-g17G9gGT.js";import{p as c}from"./Page-Cj8EiXz7.js";import{C as l}from"./CartesianGrid-CvItI3Gb.js";import{X as d}from"./XAxis-DronaaAE.js";import{Y as y}from"./YAxis-BIThgNZf.js";import{L as u}from"./Legend-CGByIcmn.js";import{L as h}from"./Line-CLNik0KD.js";import{T as g}from"./Tooltip-Cf6zvthR.js";import"./preload-helper-Dp1pzeXC.js";import"./RechartsWrapper-D-QAm0pR.js";import"./resolveDefaultProps-DFgp_Nap.js";import"./get-DkFe6FfX.js";import"./axisSelectors-BVdAUqxt.js";import"./redux-toolkit.esm-DoRbuGj5.js";import"./index-D_0tqc6R.js";import"./index-C2BLdOdB.js";import"./polarAxisSelectors-CJ1aCWbG.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DjXyNMUD.js";import"./index-Brh72gNC.js";import"./index-BFzfPe1c.js";import"./renderedTicksSlice-DVFbmNT3.js";import"./index-CaorkVnr.js";import"./fillDefinitions-oC3mF3oC.js";import"./CartesianChart-BrbHf0mO.js";import"./chartDataContext-CHaCW8cf.js";import"./CategoricalChart-CjY97ClO.js";import"./CartesianAxis-CGTJccLL.js";import"./tags-1ets24TJ.js";import"./Layer-BuLtd0us.js";import"./Text-JtqocICX.js";import"./ZIndexLayer-TM1Moemm.js";import"./Label-S0esl-eT.js";import"./types-WBVlN097.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./Symbols-BDogStaO.js";import"./symbol-cr8gOnPa.js";import"./path-BBMZd4YL.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./getRadiusAndStrokeWidthFromDot-D4sHssYR.js";import"./Curve-Bbt8DpEQ.js";import"./step-CKca6jBw.js";import"./useAnimationId-C6voHSk8.js";import"./dataEntryStyles-i3SYKKd5.js";import"./ActivePoints-u4vxl-MH.js";import"./Dot-CYasr-Zo.js";import"./activeStyles-6mZIiDES.js";import"./ErrorBarContext-D2s14gXi.js";import"./SetGraphicalItem-Cvt9OnVn.js";import"./ActiveShapeUtils-Dck-5eub.js";import"./useEffectiveDataKey-BwK33_6N.js";import"./Cross-BU3hvUOl.js";import"./Rectangle-DITyQuEe.js";import"./util-Dxo8gN5i.js";import"./Sector-DMq2g3gX.js";const Ct={component:m,docs:{autodocs:!1}},e={render:()=>{const[r,o]=p.useState("pv");return t.createElement(t.Fragment,null,t.createElement("button",{type:"button",onClick:()=>{o(r==="pv"?"uv":"pv")}},"Change Data Key"),t.createElement(s,{width:"100%",height:"100%"},t.createElement(m,{width:500,height:400,data:c},t.createElement(l,{strokeDasharray:"3 3"}),t.createElement(d,{dataKey:"name"}),t.createElement(y,null),t.createElement(u,null),t.createElement(h,{type:"monotone",dataKey:r,stroke:"#8884d8",activeDot:{r:8}}),t.createElement(g,null))))}},Et=["ToggleBetweenDataKeys"];var a,i,n;e.parameters={...e.parameters,docs:{...(a=e.parameters)==null?void 0:a.docs,source:{originalSource:`{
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

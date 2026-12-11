import{r as p,R as t}from"./iframe-BruR2BgF.js";import{L as m}from"./LineChart-BnNZ97m4.js";import{R as s}from"./zIndexSlice-CA0LK5r9.js";import{p as c}from"./Page-Cj8EiXz7.js";import{C as l}from"./CartesianGrid-DBgQeAzi.js";import{X as d}from"./XAxis-CRUoSPej.js";import{Y as y}from"./YAxis-t7Ww8OTd.js";import{L as u}from"./Legend-oXHdDXFz.js";import{L as h}from"./Line-DcwZEGeT.js";import{T as g}from"./Tooltip-XmimTo4g.js";import"./preload-helper-Dp1pzeXC.js";import"./RechartsWrapper-B_RWZrDZ.js";import"./resolveDefaultProps-BGosBEfX.js";import"./get-DkFe6FfX.js";import"./axisSelectors-DMdyIrfX.js";import"./redux-toolkit.esm-DVAGts0s.js";import"./index-Ce_PpaE8.js";import"./index-DePYXkMI.js";import"./polarAxisSelectors-CoYJaVSJ.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DjXyNMUD.js";import"./index-CX1CxPEL.js";import"./index-BFx3_oUP.js";import"./renderedTicksSlice-B7ZYm1TE.js";import"./index-BlQmulsN.js";import"./fillDefinitions-DlUTN5c2.js";import"./CartesianChart-DJHvKHNH.js";import"./chartDataContext-BK_q-vYN.js";import"./CategoricalChart-DohTEfAs.js";import"./CartesianAxis-Bt7RD8NX.js";import"./tags-1ets24TJ.js";import"./Layer-b0mqLnmf.js";import"./Text-D7WJ7Kp4.js";import"./ZIndexLayer-CaMqKB78.js";import"./Label-BK7bFza8.js";import"./types-Dmepnu-W.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./Symbols-CSLdT_F5.js";import"./symbol-DdFwJHM5.js";import"./path-BBMZd4YL.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./getRadiusAndStrokeWidthFromDot-BS9OTozv.js";import"./Curve-hQKGDZMF.js";import"./step-D6_bt8St.js";import"./useAnimationId-yakYE91a.js";import"./dataEntryStyles-C9Y2gEcv.js";import"./ActivePoints-DRTs5a8i.js";import"./Dot-BPQjfr43.js";import"./activeStyles-BjtuPLPI.js";import"./ErrorBarContext-CTTr5Lzm.js";import"./SetGraphicalItem-_Odk-GXd.js";import"./ActiveShapeUtils-Du7CRunc.js";import"./useEffectiveDataKey-CZ_ZhXpt.js";import"./Cross-CrCeMDzC.js";import"./Rectangle-Z4MdDYFZ.js";import"./util-Dxo8gN5i.js";import"./Sector-C3RxICD5.js";const Ct={component:m,docs:{autodocs:!1}},e={render:()=>{const[r,o]=p.useState("pv");return t.createElement(t.Fragment,null,t.createElement("button",{type:"button",onClick:()=>{o(r==="pv"?"uv":"pv")}},"Change Data Key"),t.createElement(s,{width:"100%",height:"100%"},t.createElement(m,{width:500,height:400,data:c},t.createElement(l,{strokeDasharray:"3 3"}),t.createElement(d,{dataKey:"name"}),t.createElement(y,null),t.createElement(u,null),t.createElement(h,{type:"monotone",dataKey:r,stroke:"#8884d8",activeDot:{r:8}}),t.createElement(g,null))))}},Et=["ToggleBetweenDataKeys"];var a,i,n;e.parameters={...e.parameters,docs:{...(a=e.parameters)==null?void 0:a.docs,source:{originalSource:`{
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

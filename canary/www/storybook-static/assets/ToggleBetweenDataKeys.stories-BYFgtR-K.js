import{r as p,R as t}from"./iframe-BTWM0r_p.js";import{L as m}from"./LineChart-BWGspPrB.js";import{R as s}from"./zIndexSlice-FSdM67Ux.js";import{p as c}from"./Page-Cj8EiXz7.js";import{C as l}from"./CartesianGrid-czo8Ftqz.js";import{X as d}from"./XAxis-Bf4ynbJR.js";import{Y as y}from"./YAxis-CwPevhjH.js";import{L as u}from"./Legend-zeKfLBS_.js";import{L as h}from"./Line-Dpzgw_-9.js";import{T as g}from"./Tooltip-DeYQwcvX.js";import"./preload-helper-Dp1pzeXC.js";import"./RechartsWrapper-CeZjsZoE.js";import"./resolveDefaultProps-DJ4tBTvo.js";import"./get-DkFe6FfX.js";import"./axisSelectors-CFNlounj.js";import"./redux-toolkit.esm-x2YliAKT.js";import"./index-C2S4w8Fo.js";import"./index-DUGvZHlg.js";import"./polarAxisSelectors-wgyznfuR.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DjXyNMUD.js";import"./index-uPU_PezM.js";import"./index-TGLGKr_s.js";import"./renderedTicksSlice-sDHLpR70.js";import"./index-CN9S2EXu.js";import"./fillDefinitions-D0F6uwJH.js";import"./CartesianChart-B2arQoUs.js";import"./chartDataContext-QCP4ZWYq.js";import"./CategoricalChart-DPszxidx.js";import"./CartesianAxis-rfD6HB5a.js";import"./tags-1ets24TJ.js";import"./Layer-BiarzgQN.js";import"./Text-BGRKIhZS.js";import"./ZIndexLayer-B0NLziHC.js";import"./Label-hpJXxN3O.js";import"./types-DgKGlQQU.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./Symbols-5C7_4E5H.js";import"./symbol-C9BRjl__.js";import"./path-BBMZd4YL.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./getRadiusAndStrokeWidthFromDot-BIDZJId0.js";import"./Curve-7mh0UNhW.js";import"./step-DsWExjLx.js";import"./useAnimationId-DZ5LZHI_.js";import"./dataEntryStyles-VIjggxo6.js";import"./ActivePoints-C8o-0mZT.js";import"./Dot-DvV3tDpn.js";import"./activeStyles-D4GeFPsi.js";import"./ErrorBarContext-xtoUtmal.js";import"./SetGraphicalItem-YpwPTPQ8.js";import"./ActiveShapeUtils-CF3mgZmu.js";import"./useEffectiveDataKey-BZSZ9s_y.js";import"./Cross-CLtMRNrG.js";import"./Rectangle-DtOUvYLw.js";import"./util-Dxo8gN5i.js";import"./Sector-CmSmDuyY.js";const Ct={component:m,docs:{autodocs:!1}},e={render:()=>{const[r,o]=p.useState("pv");return t.createElement(t.Fragment,null,t.createElement("button",{type:"button",onClick:()=>{o(r==="pv"?"uv":"pv")}},"Change Data Key"),t.createElement(s,{width:"100%",height:"100%"},t.createElement(m,{width:500,height:400,data:c},t.createElement(l,{strokeDasharray:"3 3"}),t.createElement(d,{dataKey:"name"}),t.createElement(y,null),t.createElement(u,null),t.createElement(h,{type:"monotone",dataKey:r,stroke:"#8884d8",activeDot:{r:8}}),t.createElement(g,null))))}},Et=["ToggleBetweenDataKeys"];var a,i,n;e.parameters={...e.parameters,docs:{...(a=e.parameters)==null?void 0:a.docs,source:{originalSource:`{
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

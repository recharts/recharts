import{r as p,R as t}from"./iframe-D40O-wjr.js";import{L as m}from"./LineChart-Cp6IDM-x.js";import{R as s}from"./zIndexSlice-BhUcgJ6J.js";import{p as c}from"./Page-Cj8EiXz7.js";import{C as l}from"./CartesianGrid-ltM11p_W.js";import{X as d}from"./XAxis-DLuchv_V.js";import{Y as y}from"./YAxis-CQHihiq2.js";import{L as u}from"./Legend-C2U22eID.js";import{L as h}from"./Line-DG01NDKD.js";import{T as g}from"./Tooltip-VgTks6QS.js";import"./preload-helper-Dp1pzeXC.js";import"./RechartsWrapper-BrfIaSOD.js";import"./resolveDefaultProps-CXgBZ3CW.js";import"./get-DkFe6FfX.js";import"./axisSelectors-DlGrGC91.js";import"./redux-toolkit.esm-BkF9H2FT.js";import"./index-Curkt-lX.js";import"./index-C9d8XSTY.js";import"./polarAxisSelectors-B2oj8AA0.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DjXyNMUD.js";import"./index-C6BliaPd.js";import"./index-3HBkT2WV.js";import"./renderedTicksSlice-CG-tNfIN.js";import"./index-C21tSE_O.js";import"./fillDefinitions-DVDd3l2T.js";import"./CartesianChart-rLdqA2vX.js";import"./chartDataContext-BKJG-f9w.js";import"./CategoricalChart-dO4V8qkQ.js";import"./CartesianAxis-DLyx57xM.js";import"./tags-1ets24TJ.js";import"./Layer-B1jguOSM.js";import"./Text-QPI2lbTJ.js";import"./ZIndexLayer-Dj1imSSw.js";import"./Label-DvSJ1MAe.js";import"./types-D4l3rQ64.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./Symbols-1Uepkjvq.js";import"./symbol-C6KzaWa9.js";import"./path-BBMZd4YL.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./getRadiusAndStrokeWidthFromDot-Hs-h_RAD.js";import"./Curve-QQANoJor.js";import"./step-CdfEJACR.js";import"./useAnimationId-Bry2zIu8.js";import"./dataEntryStyles-Cyd_n6j_.js";import"./ActivePoints-C3zcWGxp.js";import"./Dot-CweAecLh.js";import"./activeStyles-CDAyN_jb.js";import"./ErrorBarContext-Bo_UitSA.js";import"./SetGraphicalItem-Ca2afske.js";import"./ActiveShapeUtils-Jw_aQvyV.js";import"./useEffectiveDataKey-Bty1FuBK.js";import"./Cross-DC0D5Dpo.js";import"./Rectangle-CMLpG_bl.js";import"./util-Dxo8gN5i.js";import"./Sector-C3JuJWQ4.js";const Ct={component:m,docs:{autodocs:!1}},e={render:()=>{const[r,o]=p.useState("pv");return t.createElement(t.Fragment,null,t.createElement("button",{type:"button",onClick:()=>{o(r==="pv"?"uv":"pv")}},"Change Data Key"),t.createElement(s,{width:"100%",height:"100%"},t.createElement(m,{width:500,height:400,data:c},t.createElement(l,{strokeDasharray:"3 3"}),t.createElement(d,{dataKey:"name"}),t.createElement(y,null),t.createElement(u,null),t.createElement(h,{type:"monotone",dataKey:r,stroke:"#8884d8",activeDot:{r:8}}),t.createElement(g,null))))}},Et=["ToggleBetweenDataKeys"];var a,i,n;e.parameters={...e.parameters,docs:{...(a=e.parameters)==null?void 0:a.docs,source:{originalSource:`{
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

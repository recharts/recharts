import{r as p,R as t}from"./iframe-DVKB1Cvi.js";import{L as n}from"./LineChart-d6R9CpOE.js";import{R as s}from"./zIndexSlice-BQOz6z2v.js";import{p as c}from"./Page-Cj8EiXz7.js";import{C as l}from"./CartesianGrid-BV_OSjtc.js";import{X as d}from"./XAxis-DOvsSkDS.js";import{Y as y}from"./YAxis-Y9BzyWGM.js";import{L as u}from"./Legend-BL9FSbp2.js";import{L as h}from"./Line-CljbBlif.js";import{T as g}from"./Tooltip-CJIftEWs.js";import"./preload-helper-Dp1pzeXC.js";import"./RechartsWrapper-6qwXUNH_.js";import"./resolveDefaultProps-COZWk0IP.js";import"./get-cmkoey9f.js";import"./axisSelectors-BzKH_6xp.js";import"./redux-toolkit.esm-ChdzBqnx.js";import"./index-CqBNpOyg.js";import"./index-ytvIF__v.js";import"./polarAxisSelectors-DpBWcm-P.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DnGITasq.js";import"./index-C-X8Pb32.js";import"./index-B4vvq0GJ.js";import"./renderedTicksSlice-B7wX7E2a.js";import"./index-D6GGByAU.js";import"./fillDefinitions-CDudqjwF.js";import"./CartesianChart-D9kEwLql.js";import"./chartDataContext-vQEgm9up.js";import"./CategoricalChart-BMC5MBq4.js";import"./CartesianAxis-wU3xU0md.js";import"./Layer-CvzdCOZ-.js";import"./Text-SuEoga3D.js";import"./ZIndexLayer-lk15BKmV.js";import"./Label-DRd7kwT3.js";import"./types-CXZZ3_Fj.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./isBuffer-4us00J3R.js";import"./Symbols-CWqyXPlD.js";import"./symbol-B3wagsk3.js";import"./path-BBMZd4YL.js";import"./getUniqPayload-B-RmqOKk.js";import"./uniqBy-CRtBRWW_.js";import"./iteratee-CY05I6kt.js";import"./isArguments-D_mRQkS-.js";import"./getRadiusAndStrokeWidthFromDot-t3csaFxz.js";import"./Curve-DdIaMTBv.js";import"./step-DZJDQr90.js";import"./useZoomAwareAnimation-DkyH4yaA.js";import"./dataEntryStyles-CrKLSj-U.js";import"./ActivePoints-CaahKIEf.js";import"./Dot-CRgitebC.js";import"./activeStyles-BH16cxpJ.js";import"./useAnimationId-BaNDHDHm.js";import"./ErrorBarContext-DJPh77Ex.js";import"./SetGraphicalItem-CgAJsrB8.js";import"./ActiveShapeUtils-DFE_3tiw.js";import"./useEffectiveDataKey-C9HS4eMi.js";import"./Cross-BTJ1TcYp.js";import"./Rectangle-EA_cEMQ9.js";import"./util-Dxo8gN5i.js";import"./Sector-DRMU3ziw.js";const wt={component:n,docs:{autodocs:!1}},e={render:()=>{const[r,o]=p.useState("pv");return t.createElement(t.Fragment,null,t.createElement("button",{type:"button",onClick:()=>{o(r==="pv"?"uv":"pv")}},"Change Data Key"),t.createElement(s,{width:"100%",height:"100%"},t.createElement(n,{width:500,height:400,data:c},t.createElement(l,{strokeDasharray:"3 3"}),t.createElement(d,{dataKey:"name"}),t.createElement(y,null),t.createElement(u,null),t.createElement(h,{type:"monotone",dataKey:r,stroke:"#8884d8",activeDot:{r:8}}),t.createElement(g,null))))}},xt=["ToggleBetweenDataKeys"];var a,i,m;e.parameters={...e.parameters,docs:{...(a=e.parameters)==null?void 0:a.docs,source:{originalSource:`{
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

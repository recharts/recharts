import{r as i,R as e}from"./iframe-CNrhsO2T.js";import{L as m}from"./LineChartArgs-RxgmzGgS.js";import{g as y}from"./utils-ePvtT4un.js";import{p as A}from"./Page-Cj8EiXz7.js";import{L as a}from"./LineChart-BGIdfhsI.js";import{R as C}from"./zIndexSlice-D9alHz-i.js";import{L as s}from"./Line-TJQXhzst.js";import{X as p}from"./XAxis-C7_mXuC0.js";import{T as c}from"./Tooltip-5CK8s1Of.js";import"./preload-helper-Dp1pzeXC.js";import"./RechartsWrapper-ClkWiEmB.js";import"./resolveDefaultProps-DkRACRiV.js";import"./get-cmkoey9f.js";import"./axisSelectors-DI4eA2Ot.js";import"./redux-toolkit.esm-jqwNFPNw.js";import"./index-Sp6KAnsm.js";import"./index-EG9LbxHx.js";import"./polarAxisSelectors-B12R_Uc-.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-CntMDjt9.js";import"./index-D0rytVzf.js";import"./index-CNzijC94.js";import"./renderedTicksSlice-DvRmAOkW.js";import"./index-Dbp3ZrDh.js";import"./fillDefinitions-_XIEt2CN.js";import"./CartesianChart-itH3bahS.js";import"./chartDataContext-C41Uu4Kb.js";import"./CategoricalChart-DdKjBIHk.js";import"./getRadiusAndStrokeWidthFromDot-2RPsx84-.js";import"./Layer-CsoxoaJs.js";import"./Curve-BPzHhOMf.js";import"./types-DMhm0X2H.js";import"./step-COyYUWLk.js";import"./path-BBMZd4YL.js";import"./useZoomAwareAnimation-DE6jPKHF.js";import"./dataEntryStyles-jm3RV3pE.js";import"./Label-BSEreKQU.js";import"./Text-DlGwU-br.js";import"./ZIndexLayer-BFXI4C0l.js";import"./ActivePoints-BzcTa25D.js";import"./Dot-CSCMSd6s.js";import"./activeStyles-Bp-h9qPG.js";import"./useAnimationId-CcY7vPNp.js";import"./Symbols-CohMCYZS.js";import"./symbol-Cd9_TCBB.js";import"./ErrorBarContext-D-dxmawj.js";import"./SetGraphicalItem-BFHC0F5T.js";import"./ActiveShapeUtils-CThu-h82.js";import"./useEffectiveDataKey-9xHBCpMc.js";import"./CartesianAxis-BvOVUgw2.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./isBuffer-4us00J3R.js";import"./getUniqPayload-BcUIpd47.js";import"./uniqBy-BLjtB2Mp.js";import"./iteratee-DTYttQM2.js";import"./isArguments-D_mRQkS-.js";import"./Cross-anKN4IMK.js";import"./Rectangle-DVv2kRDe.js";import"./util-Dxo8gN5i.js";import"./Sector-BB0BE-4s.js";const Ke={argTypes:m,component:a},r={name:"Simple",render:t=>{const[f,o]=i.useState(!1),k=i.useCallback(()=>{o(!0)},[o]),L=i.useCallback(()=>{o(!1)},[o]);return e.createElement(C,{width:"100%",height:400},e.createElement(a,{...t},e.createElement(s,{onMouseEnter:k,onMouseLeave:L,dataKey:"uv",strokeWidth:f?8:4,animationDuration:5e3})))},args:{...y(m),data:A}},n={render:t=>e.createElement("div",null,e.createElement(a,{...t,id:"BookOne",className:"BookOne"},e.createElement(s,{isAnimationActive:!1,name:"BookOne",type:"monotone",dataKey:"uv",stroke:"#111"}),e.createElement(p,{dataKey:"name"}),e.createElement(c,{active:!0})),e.createElement(a,{...t,id:"BookTwo",className:"BookTwo"},e.createElement(s,{isAnimationActive:!1,name:"BookTwo",type:"monotone",dataKey:"uv",stroke:"#ff7300"}),e.createElement(p,{dataKey:"name"}),e.createElement(c,null))),args:{...y(m),data:A,syncId:"example-syncId",width:400,height:400}},Oe=["API","SynchronizedTooltip"];var d,l,u;r.parameters={...r.parameters,docs:{...(d=r.parameters)==null?void 0:d.docs,source:{originalSource:`{
  name: 'Simple',
  render: (args: Args) => {
    const [isHovered, setIsHovered] = useState(false);
    const onMouseEnter = useCallback(() => {
      setIsHovered(true);
    }, [setIsHovered]);
    const onMouseLeave = useCallback(() => {
      setIsHovered(false);
    }, [setIsHovered]);
    return <ResponsiveContainer width="100%" height={400}>
        <LineChart {...args}>
          <Line onMouseEnter={onMouseEnter} onMouseLeave={onMouseLeave} dataKey="uv" strokeWidth={isHovered ? 8 : 4} animationDuration={5000} />
        </LineChart>
      </ResponsiveContainer>;
  },
  args: {
    ...getStoryArgsFromArgsTypesObject(LineChartArgs),
    data: pageData
  }
}`,...(u=(l=r.parameters)==null?void 0:l.docs)==null?void 0:u.source}}};var g,v,h;n.parameters={...n.parameters,docs:{...(g=n.parameters)==null?void 0:g.docs,source:{originalSource:`{
  render: (args: Args) => {
    return <div>
        <LineChart {...args} id="BookOne" className="BookOne">
          <Line isAnimationActive={false} name="BookOne" type="monotone" dataKey="uv" stroke="#111" />
          <XAxis dataKey="name" />
          <Tooltip active />
        </LineChart>
        <LineChart {...args} id="BookTwo" className="BookTwo">
          <Line isAnimationActive={false} name="BookTwo" type="monotone" dataKey="uv" stroke="#ff7300" />
          <XAxis dataKey="name" />
          <Tooltip />
        </LineChart>
      </div>;
  },
  args: {
    ...getStoryArgsFromArgsTypesObject(LineChartArgs),
    data: pageData,
    syncId: 'example-syncId',
    width: 400,
    height: 400
  }
}`,...(h=(v=n.parameters)==null?void 0:v.docs)==null?void 0:h.source}}};export{r as API,n as SynchronizedTooltip,Oe as __namedExportsOrder,Ke as default};

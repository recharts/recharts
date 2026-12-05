import{r as i,R as e}from"./iframe-Bckm5bSq.js";import{L as m}from"./LineChartArgs-B5EKjR8R.js";import{g as y}from"./utils-ePvtT4un.js";import{p as A}from"./Page-Cj8EiXz7.js";import{L as a}from"./LineChart-D5CbpEUY.js";import{R as C}from"./zIndexSlice-Dc5JtI-c.js";import{L as s}from"./Line-DcZhpnOt.js";import{X as p}from"./XAxis-ByQQOZqU.js";import{T as c}from"./Tooltip-m3teqYpQ.js";import"./preload-helper-Dp1pzeXC.js";import"./RechartsWrapper-TzGSj_9B.js";import"./resolveDefaultProps-CGI_cmml.js";import"./get-cmkoey9f.js";import"./axisSelectors-dvWK1XrU.js";import"./redux-toolkit.esm-99cO2mLl.js";import"./index-Cjrycft9.js";import"./index-DBP3cwFb.js";import"./polarAxisSelectors-C9Jrsgsn.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-BvBwnoAm.js";import"./index-pJuYo8T5.js";import"./index-CDbvXbZO.js";import"./renderedTicksSlice-HVGeZEO5.js";import"./index-wwkARlKu.js";import"./fillDefinitions-BEzn8evV.js";import"./CartesianChart-goz5FU2o.js";import"./chartDataContext-BUT4mBJw.js";import"./CategoricalChart-BylKW6yB.js";import"./getRadiusAndStrokeWidthFromDot-BhVSMjcX.js";import"./Layer-DVeIVx2x.js";import"./Curve-HX9ilKik.js";import"./types-CB5aRVN8.js";import"./step-KZYahSzj.js";import"./path-BBMZd4YL.js";import"./useZoomAwareAnimation-BPSXg9xx.js";import"./dataEntryStyles-BvYCFRPB.js";import"./Label-BET-qtSR.js";import"./Text-DcckGGFG.js";import"./ZIndexLayer-Ce0BzuUL.js";import"./ActivePoints-D5-nL6ix.js";import"./Dot-YcBP5Mat.js";import"./activeStyles-k8EIJGbI.js";import"./useAnimationId-DpAyyOhG.js";import"./Symbols-CXzRiPRq.js";import"./symbol-IDoegTkk.js";import"./ErrorBarContext-Bck9rqac.js";import"./SetGraphicalItem-CUP2FA63.js";import"./ActiveShapeUtils-DruZJ-Tb.js";import"./useEffectiveDataKey-C4v9YVms.js";import"./CartesianAxis-BUUiV1vm.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./isBuffer-4us00J3R.js";import"./getUniqPayload-DEJFGpDN.js";import"./uniqBy-BWUW9bou.js";import"./iteratee-CuTkQ5LD.js";import"./isArguments-D_mRQkS-.js";import"./Cross-tJuCCTNK.js";import"./Rectangle-BfhyAUT4.js";import"./util-Dxo8gN5i.js";import"./Sector-CtM2f3zz.js";const Ke={argTypes:m,component:a},r={name:"Simple",render:t=>{const[f,o]=i.useState(!1),k=i.useCallback(()=>{o(!0)},[o]),L=i.useCallback(()=>{o(!1)},[o]);return e.createElement(C,{width:"100%",height:400},e.createElement(a,{...t},e.createElement(s,{onMouseEnter:k,onMouseLeave:L,dataKey:"uv",strokeWidth:f?8:4,animationDuration:5e3})))},args:{...y(m),data:A}},n={render:t=>e.createElement("div",null,e.createElement(a,{...t,id:"BookOne",className:"BookOne"},e.createElement(s,{isAnimationActive:!1,name:"BookOne",type:"monotone",dataKey:"uv",stroke:"#111"}),e.createElement(p,{dataKey:"name"}),e.createElement(c,{active:!0})),e.createElement(a,{...t,id:"BookTwo",className:"BookTwo"},e.createElement(s,{isAnimationActive:!1,name:"BookTwo",type:"monotone",dataKey:"uv",stroke:"#ff7300"}),e.createElement(p,{dataKey:"name"}),e.createElement(c,null))),args:{...y(m),data:A,syncId:"example-syncId",width:400,height:400}},Oe=["API","SynchronizedTooltip"];var d,l,u;r.parameters={...r.parameters,docs:{...(d=r.parameters)==null?void 0:d.docs,source:{originalSource:`{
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

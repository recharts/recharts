import{r as i,R as e}from"./iframe-NKnUPUei.js";import{L as m}from"./LineChartArgs-B5EKjR8R.js";import{g as y}from"./utils-ePvtT4un.js";import{p as A}from"./Page-Cj8EiXz7.js";import{L as a}from"./LineChart-7oPnRiKy.js";import{R as C}from"./zIndexSlice-CFgbRenr.js";import{L as s}from"./Line-CpjdRNTt.js";import{X as p}from"./XAxis-DFFXpHoI.js";import{T as c}from"./Tooltip-CostEkLY.js";import"./preload-helper-Dp1pzeXC.js";import"./RechartsWrapper-WeGSjJiF.js";import"./resolveDefaultProps-yG2RjKoG.js";import"./get-cmkoey9f.js";import"./axisSelectors-LxwumFks.js";import"./redux-toolkit.esm-D0ITJJb9.js";import"./index-Not4Abyi.js";import"./index-CEwmploh.js";import"./polarAxisSelectors-CRge828i.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DaR7Rb5F.js";import"./index-D_xqp8B4.js";import"./index-SY6KJH1m.js";import"./renderedTicksSlice-E-dgeeDz.js";import"./index-DTp8Topf.js";import"./fillDefinitions-oBmelg2O.js";import"./CartesianChart-NOMh5sqo.js";import"./chartDataContext-BwuLtir5.js";import"./CategoricalChart-BMG1Gq4M.js";import"./getRadiusAndStrokeWidthFromDot-Dr-gv2pD.js";import"./Layer-ByHTmY5Q.js";import"./Curve-Sh99PMRJ.js";import"./types-DAW8AK5r.js";import"./step-BDo-kAv5.js";import"./path-BBMZd4YL.js";import"./useZoomAwareAnimation-Gw5ZNRN4.js";import"./dataEntryStyles-B8NdqU6F.js";import"./Label-BGsqUgGl.js";import"./Text-D_40tThc.js";import"./ZIndexLayer-Dx5WCXAd.js";import"./ActivePoints-BXyFBEy5.js";import"./Dot-BWhB1Xvb.js";import"./activeStyles-CHRfBdNS.js";import"./useAnimationId-DKBDZfNH.js";import"./Symbols-q9bCfGpr.js";import"./symbol-CzU7xSv4.js";import"./ErrorBarContext-D4_J8GdK.js";import"./SetGraphicalItem-hmfhjggS.js";import"./ActiveShapeUtils-DUSqC2Kv.js";import"./useEffectiveDataKey-C_nRlWvt.js";import"./CartesianAxis-CqFAjo5M.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./isBuffer-4us00J3R.js";import"./getUniqPayload-iSfAuSky.js";import"./uniqBy-B5Qnk7G3.js";import"./iteratee-nVI-GBhP.js";import"./isArguments-D_mRQkS-.js";import"./Cross-TUJeVkyo.js";import"./Rectangle-Cg6Htle1.js";import"./util-Dxo8gN5i.js";import"./Sector-B84X1LZ4.js";const Ke={argTypes:m,component:a},r={name:"Simple",render:t=>{const[f,o]=i.useState(!1),k=i.useCallback(()=>{o(!0)},[o]),L=i.useCallback(()=>{o(!1)},[o]);return e.createElement(C,{width:"100%",height:400},e.createElement(a,{...t},e.createElement(s,{onMouseEnter:k,onMouseLeave:L,dataKey:"uv",strokeWidth:f?8:4,animationDuration:5e3})))},args:{...y(m),data:A}},n={render:t=>e.createElement("div",null,e.createElement(a,{...t,id:"BookOne",className:"BookOne"},e.createElement(s,{isAnimationActive:!1,name:"BookOne",type:"monotone",dataKey:"uv",stroke:"#111"}),e.createElement(p,{dataKey:"name"}),e.createElement(c,{active:!0})),e.createElement(a,{...t,id:"BookTwo",className:"BookTwo"},e.createElement(s,{isAnimationActive:!1,name:"BookTwo",type:"monotone",dataKey:"uv",stroke:"#ff7300"}),e.createElement(p,{dataKey:"name"}),e.createElement(c,null))),args:{...y(m),data:A,syncId:"example-syncId",width:400,height:400}},Oe=["API","SynchronizedTooltip"];var d,l,u;r.parameters={...r.parameters,docs:{...(d=r.parameters)==null?void 0:d.docs,source:{originalSource:`{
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

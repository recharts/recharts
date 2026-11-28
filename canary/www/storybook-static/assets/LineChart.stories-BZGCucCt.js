import{r as i,R as e}from"./iframe-CEOcKmGw.js";import{L as m}from"./LineChartArgs-C6kzjQAk.js";import{g as y}from"./utils-ePvtT4un.js";import{p as A}from"./Page-Cj8EiXz7.js";import{L as a}from"./LineChart-CezTrIaT.js";import{R as C}from"./zIndexSlice-CiEef8XQ.js";import{L as s}from"./Line-CoBlTWiJ.js";import{X as p}from"./XAxis-B26ovWKq.js";import{T as c}from"./Tooltip-CvDN_ahZ.js";import"./preload-helper-Dp1pzeXC.js";import"./RechartsWrapper-BhJ1CvlL.js";import"./resolveDefaultProps-DYr_xqfR.js";import"./get-CjriyByo.js";import"./axisSelectors-CJM_8ex7.js";import"./redux-toolkit.esm-DC-2ZmEE.js";import"./index-BhfBOJlX.js";import"./index-B4GxfADJ.js";import"./polarAxisSelectors-DzXEN5ID.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-C6Ieh2d1.js";import"./index-hUnwMjRM.js";import"./index-B3ZQyVBm.js";import"./renderedTicksSlice-Cm6rCEUi.js";import"./index-BUv9-mmF.js";import"./fillDefinitions-Dv-gC2h3.js";import"./CartesianChart-Cviz3rby.js";import"./chartDataContext-s_ipfXiv.js";import"./CategoricalChart-B3nyurDN.js";import"./getRadiusAndStrokeWidthFromDot-vYQw6F4M.js";import"./Layer-CilNGxkP.js";import"./Curve-B0hLVS70.js";import"./types-zV1beHdF.js";import"./step-BYzj8C4b.js";import"./path-BBMZd4YL.js";import"./dataEntryStyles-ByiL-qaM.js";import"./Label-117eeUsO.js";import"./Text-DjdyS2vT.js";import"./ZIndexLayer-HS0bB4v1.js";import"./ActivePoints-bOiEw6ra.js";import"./Dot-DbijbEhZ.js";import"./activeStyles-B6KbGipm.js";import"./useAnimationId-CQ4Nd2U5.js";import"./Symbols-DY5sZ9R9.js";import"./symbol-DSNnbMmd.js";import"./ErrorBarContext-B1CZAmJd.js";import"./SetGraphicalItem-C7zOwGOP.js";import"./ActiveShapeUtils-DIYH2Axb.js";import"./useEffectiveDataKey-C51dosGN.js";import"./CartesianAxis-C2htIN8U.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./isBuffer-AZzsDYE7.js";import"./getUniqPayload-BEwHOinF.js";import"./uniqBy-vBZdTYNH.js";import"./iteratee-CEWZ8Fz3.js";import"./isArguments-yB-y1yaH.js";import"./Cross-Ctigj_an.js";import"./Rectangle-C_WTZRsn.js";import"./util-Dxo8gN5i.js";import"./Sector-D1JSkc_i.js";const we={argTypes:m,component:a},r={name:"Simple",render:t=>{const[f,o]=i.useState(!1),k=i.useCallback(()=>{o(!0)},[o]),L=i.useCallback(()=>{o(!1)},[o]);return e.createElement(C,{width:"100%",height:400},e.createElement(a,{...t},e.createElement(s,{onMouseEnter:k,onMouseLeave:L,dataKey:"uv",strokeWidth:f?8:4,animationDuration:5e3})))},args:{...y(m),data:A}},n={render:t=>e.createElement("div",null,e.createElement(a,{...t,id:"BookOne",className:"BookOne"},e.createElement(s,{isAnimationActive:!1,name:"BookOne",type:"monotone",dataKey:"uv",stroke:"#111"}),e.createElement(p,{dataKey:"name"}),e.createElement(c,{active:!0})),e.createElement(a,{...t,id:"BookTwo",className:"BookTwo"},e.createElement(s,{isAnimationActive:!1,name:"BookTwo",type:"monotone",dataKey:"uv",stroke:"#ff7300"}),e.createElement(p,{dataKey:"name"}),e.createElement(c,null))),args:{...y(m),data:A,syncId:"example-syncId",width:400,height:400}},Ke=["API","SynchronizedTooltip"];var d,l,u;r.parameters={...r.parameters,docs:{...(d=r.parameters)==null?void 0:d.docs,source:{originalSource:`{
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
}`,...(h=(v=n.parameters)==null?void 0:v.docs)==null?void 0:h.source}}};export{r as API,n as SynchronizedTooltip,Ke as __namedExportsOrder,we as default};

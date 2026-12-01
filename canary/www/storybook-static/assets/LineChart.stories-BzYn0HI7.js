import{r as i,R as e}from"./iframe-BjSIIAae.js";import{L as m}from"./LineChartArgs-C6kzjQAk.js";import{g as y}from"./utils-ePvtT4un.js";import{p as A}from"./Page-Cj8EiXz7.js";import{L as a}from"./LineChart-bs7AxgUA.js";import{R as C}from"./zIndexSlice-CVwCfPpD.js";import{L as s}from"./Line-CwCGSRTL.js";import{X as p}from"./XAxis-BZSvsukR.js";import{T as c}from"./Tooltip-BPMSEn8k.js";import"./preload-helper-Dp1pzeXC.js";import"./RechartsWrapper-fmBRAI2K.js";import"./resolveDefaultProps-DQ-2WDpW.js";import"./get-CjriyByo.js";import"./axisSelectors-BLMled7l.js";import"./redux-toolkit.esm-DAmDCQPp.js";import"./index-DJO51pgm.js";import"./index-rtWt6BBQ.js";import"./polarAxisSelectors-VeGcuJ8u.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-Dr7GAk9V.js";import"./index-CyrVuynB.js";import"./index-C72bKioL.js";import"./renderedTicksSlice-CphhCx0g.js";import"./index-BQ9DJwAu.js";import"./fillDefinitions-CM1Dmkqq.js";import"./CartesianChart-MWN2xsI0.js";import"./chartDataContext-C8NHUwIf.js";import"./CategoricalChart-DD6jfreX.js";import"./getRadiusAndStrokeWidthFromDot-pfOOYjjB.js";import"./Layer-CVLA0PUO.js";import"./Curve-_Kfg1PBz.js";import"./types-B-9_zkoM.js";import"./step-q48WExvp.js";import"./path-BBMZd4YL.js";import"./useZoomAwareAnimation-D012TjGI.js";import"./dataEntryStyles-DxriHJI8.js";import"./Label-K60ol7mR.js";import"./Text-KXZakidp.js";import"./ZIndexLayer--j67EIWz.js";import"./ActivePoints-BrOCTqq8.js";import"./Dot-CxnkI1XZ.js";import"./activeStyles-CxTYu7f5.js";import"./useAnimationId-sywHFO1Y.js";import"./Symbols-DGV3I6kD.js";import"./symbol-DPWvYLjt.js";import"./ErrorBarContext-BvhwwyOe.js";import"./SetGraphicalItem-Cfj13pD7.js";import"./ActiveShapeUtils-CmQ6d1Zg.js";import"./useEffectiveDataKey-SNJjpH0t.js";import"./CartesianAxis-CVltJ7Sx.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./isBuffer-AZzsDYE7.js";import"./getUniqPayload-CVCGaW3q.js";import"./uniqBy-Dzkcdn6H.js";import"./iteratee-3mtdMtI-.js";import"./isArguments-yB-y1yaH.js";import"./Cross-WgKsR6k6.js";import"./Rectangle-DS61Bt6m.js";import"./util-Dxo8gN5i.js";import"./Sector-CYJd1FxI.js";const Ke={argTypes:m,component:a},r={name:"Simple",render:t=>{const[f,o]=i.useState(!1),k=i.useCallback(()=>{o(!0)},[o]),L=i.useCallback(()=>{o(!1)},[o]);return e.createElement(C,{width:"100%",height:400},e.createElement(a,{...t},e.createElement(s,{onMouseEnter:k,onMouseLeave:L,dataKey:"uv",strokeWidth:f?8:4,animationDuration:5e3})))},args:{...y(m),data:A}},n={render:t=>e.createElement("div",null,e.createElement(a,{...t,id:"BookOne",className:"BookOne"},e.createElement(s,{isAnimationActive:!1,name:"BookOne",type:"monotone",dataKey:"uv",stroke:"#111"}),e.createElement(p,{dataKey:"name"}),e.createElement(c,{active:!0})),e.createElement(a,{...t,id:"BookTwo",className:"BookTwo"},e.createElement(s,{isAnimationActive:!1,name:"BookTwo",type:"monotone",dataKey:"uv",stroke:"#ff7300"}),e.createElement(p,{dataKey:"name"}),e.createElement(c,null))),args:{...y(m),data:A,syncId:"example-syncId",width:400,height:400}},Oe=["API","SynchronizedTooltip"];var d,l,u;r.parameters={...r.parameters,docs:{...(d=r.parameters)==null?void 0:d.docs,source:{originalSource:`{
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

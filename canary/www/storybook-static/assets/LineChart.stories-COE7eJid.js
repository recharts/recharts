import{r as i,R as e}from"./iframe-DfjJYGTg.js";import{L as m}from"./LineChartArgs-C6kzjQAk.js";import{g as y}from"./utils-ePvtT4un.js";import{p as A}from"./Page-Cj8EiXz7.js";import{L as a}from"./LineChart-D8vTfx90.js";import{R as C}from"./zIndexSlice-CQfMCuhH.js";import{L as s}from"./Line-tgnELAxu.js";import{X as p}from"./XAxis-BMPNbOzF.js";import{T as c}from"./Tooltip-BKnIEZf1.js";import"./preload-helper-Dp1pzeXC.js";import"./RechartsWrapper-C7dktUaY.js";import"./resolveDefaultProps-DjQa5-w1.js";import"./get-cmkoey9f.js";import"./axisSelectors-DCRV_GaE.js";import"./redux-toolkit.esm-Dja2qD2Z.js";import"./index-DLiVfZ2W.js";import"./index-BxvR_YGV.js";import"./polarAxisSelectors-_7AGvaHa.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-CxCxHG5r.js";import"./index-DiR3BzbP.js";import"./index-Bkh14Vbm.js";import"./renderedTicksSlice-D_HV0mkP.js";import"./index-Cx4rkML3.js";import"./fillDefinitions-0UAh8ZQW.js";import"./CartesianChart-Bil_lTjC.js";import"./chartDataContext-BO9a12oX.js";import"./CategoricalChart-C64VISuP.js";import"./getRadiusAndStrokeWidthFromDot-1ZYYksrv.js";import"./Layer-S1buH47x.js";import"./Curve-Bh3l21kP.js";import"./types-BfWLb-1E.js";import"./step-Ckb7EF3c.js";import"./path-BBMZd4YL.js";import"./useZoomAwareAnimation-DS4iTHme.js";import"./dataEntryStyles-CPJmlH2W.js";import"./Label-D6kZGfa2.js";import"./Text-Do_eUkW_.js";import"./ZIndexLayer-Dk3-x2Da.js";import"./ActivePoints-CVqYTrGg.js";import"./Dot-DkrcSyGe.js";import"./activeStyles-DLg0t3p_.js";import"./useAnimationId-CjdXgNhN.js";import"./Symbols-CQGkd0Qp.js";import"./symbol-DduyAikt.js";import"./ErrorBarContext-BYPKjOnh.js";import"./SetGraphicalItem-DtvPyFE2.js";import"./ActiveShapeUtils-CuLsyNRh.js";import"./useEffectiveDataKey-r_8cXpYw.js";import"./CartesianAxis-BtcnveBE.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./isBuffer-4us00J3R.js";import"./getUniqPayload-D4DI2p5W.js";import"./uniqBy-DRtmFKK2.js";import"./iteratee-B7MsWR_D.js";import"./isArguments-D_mRQkS-.js";import"./Cross-Dm69El9m.js";import"./Rectangle-BMG0z877.js";import"./util-Dxo8gN5i.js";import"./Sector-DemwfIM4.js";const Ke={argTypes:m,component:a},r={name:"Simple",render:t=>{const[f,o]=i.useState(!1),k=i.useCallback(()=>{o(!0)},[o]),L=i.useCallback(()=>{o(!1)},[o]);return e.createElement(C,{width:"100%",height:400},e.createElement(a,{...t},e.createElement(s,{onMouseEnter:k,onMouseLeave:L,dataKey:"uv",strokeWidth:f?8:4,animationDuration:5e3})))},args:{...y(m),data:A}},n={render:t=>e.createElement("div",null,e.createElement(a,{...t,id:"BookOne",className:"BookOne"},e.createElement(s,{isAnimationActive:!1,name:"BookOne",type:"monotone",dataKey:"uv",stroke:"#111"}),e.createElement(p,{dataKey:"name"}),e.createElement(c,{active:!0})),e.createElement(a,{...t,id:"BookTwo",className:"BookTwo"},e.createElement(s,{isAnimationActive:!1,name:"BookTwo",type:"monotone",dataKey:"uv",stroke:"#ff7300"}),e.createElement(p,{dataKey:"name"}),e.createElement(c,null))),args:{...y(m),data:A,syncId:"example-syncId",width:400,height:400}},Oe=["API","SynchronizedTooltip"];var d,l,u;r.parameters={...r.parameters,docs:{...(d=r.parameters)==null?void 0:d.docs,source:{originalSource:`{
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

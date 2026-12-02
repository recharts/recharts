import{r as i,R as e}from"./iframe-r--bDPJ2.js";import{L as m}from"./LineChartArgs-DLJToPbx.js";import{g as y}from"./utils-ePvtT4un.js";import{p as A}from"./Page-Cj8EiXz7.js";import{L as a}from"./LineChart-Coixkwzv.js";import{R as C}from"./zIndexSlice-B3ObGt2H.js";import{L as s}from"./Line-CuwZ_2fE.js";import{X as p}from"./XAxis-BfJIFYQR.js";import{T as c}from"./Tooltip-NQ5BvjrV.js";import"./preload-helper-Dp1pzeXC.js";import"./RechartsWrapper-CRJ2A0Sp.js";import"./resolveDefaultProps-BxcP_ky4.js";import"./get-cmkoey9f.js";import"./axisSelectors-YQqJNKaN.js";import"./redux-toolkit.esm-CGCMMJxh.js";import"./index-Bp5Qp2ML.js";import"./index-DtsV3PRW.js";import"./polarAxisSelectors-CMlwLlPo.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-Piu_jCyK.js";import"./index-BWu0RBmb.js";import"./index-Bu5Lw8A9.js";import"./renderedTicksSlice-DIWC58ia.js";import"./index-BZulcp9X.js";import"./fillDefinitions-5yyCAOjU.js";import"./CartesianChart-BBVeq3T6.js";import"./chartDataContext-b821UKde.js";import"./CategoricalChart-DhuCZcJ7.js";import"./getRadiusAndStrokeWidthFromDot-B8siwge8.js";import"./Layer-DfuWr1iD.js";import"./Curve-D4Rf30fJ.js";import"./types-IWjbOrOV.js";import"./step-DtpMbXeB.js";import"./path-BBMZd4YL.js";import"./useZoomAwareAnimation-DZl4BTPF.js";import"./dataEntryStyles-3ko2a2x7.js";import"./Label-Ar-4jN84.js";import"./Text-B2uogxMW.js";import"./ZIndexLayer-BwPsiDqz.js";import"./ActivePoints-O32Qcm1_.js";import"./Dot-C9p2lR3z.js";import"./activeStyles-sXci804n.js";import"./useAnimationId-DjxDXZV3.js";import"./Symbols-DCUMNzSW.js";import"./symbol-BCNj-S4D.js";import"./ErrorBarContext-C7aYmSOV.js";import"./SetGraphicalItem-C-dzTAS1.js";import"./ActiveShapeUtils-CmzttNgz.js";import"./useEffectiveDataKey-BuGj1WyN.js";import"./CartesianAxis-Whd8aKHC.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./isBuffer-4us00J3R.js";import"./getUniqPayload-D5D8U6Nh.js";import"./uniqBy-BlX3gXP0.js";import"./iteratee-nmyMk7al.js";import"./isArguments-D_mRQkS-.js";import"./Cross-DQ_f5_S3.js";import"./Rectangle-DKK3Vp5A.js";import"./util-Dxo8gN5i.js";import"./Sector-DBxPtnkz.js";const Ke={argTypes:m,component:a},r={name:"Simple",render:t=>{const[f,o]=i.useState(!1),k=i.useCallback(()=>{o(!0)},[o]),L=i.useCallback(()=>{o(!1)},[o]);return e.createElement(C,{width:"100%",height:400},e.createElement(a,{...t},e.createElement(s,{onMouseEnter:k,onMouseLeave:L,dataKey:"uv",strokeWidth:f?8:4,animationDuration:5e3})))},args:{...y(m),data:A}},n={render:t=>e.createElement("div",null,e.createElement(a,{...t,id:"BookOne",className:"BookOne"},e.createElement(s,{isAnimationActive:!1,name:"BookOne",type:"monotone",dataKey:"uv",stroke:"#111"}),e.createElement(p,{dataKey:"name"}),e.createElement(c,{active:!0})),e.createElement(a,{...t,id:"BookTwo",className:"BookTwo"},e.createElement(s,{isAnimationActive:!1,name:"BookTwo",type:"monotone",dataKey:"uv",stroke:"#ff7300"}),e.createElement(p,{dataKey:"name"}),e.createElement(c,null))),args:{...y(m),data:A,syncId:"example-syncId",width:400,height:400}},Oe=["API","SynchronizedTooltip"];var d,l,u;r.parameters={...r.parameters,docs:{...(d=r.parameters)==null?void 0:d.docs,source:{originalSource:`{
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

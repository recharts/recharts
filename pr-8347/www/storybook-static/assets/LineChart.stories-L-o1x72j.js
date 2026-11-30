import{r as i,R as e}from"./iframe-CFL1Fk_k.js";import{L as m}from"./LineChartArgs-C6kzjQAk.js";import{g as y}from"./utils-ePvtT4un.js";import{p as A}from"./Page-Cj8EiXz7.js";import{L as a}from"./LineChart-B_Jx4NAr.js";import{R as C}from"./zIndexSlice-CKDljKzV.js";import{L as s}from"./Line-SEu_K-Df.js";import{X as p}from"./XAxis-C1xkCw7X.js";import{T as c}from"./Tooltip-NtICvKEA.js";import"./preload-helper-Dp1pzeXC.js";import"./RechartsWrapper-hBUULpd3.js";import"./resolveDefaultProps-pJMTNBpQ.js";import"./get-CjriyByo.js";import"./axisSelectors-EXuw7N60.js";import"./redux-toolkit.esm-D7zLpPx8.js";import"./index-umABQ3jW.js";import"./index-DYNevy27.js";import"./polarAxisSelectors-D8wCBJqu.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-G5N0c8Eh.js";import"./index-DsV4D07u.js";import"./index-D5ZgDqdF.js";import"./renderedTicksSlice-DRmGFd_F.js";import"./index-CkQf8W9S.js";import"./fillDefinitions-CTBzd_r0.js";import"./CartesianChart-BuNe7cZ9.js";import"./chartDataContext-DgwAglyD.js";import"./CategoricalChart-Dbzz1PT7.js";import"./getRadiusAndStrokeWidthFromDot--YIywLIo.js";import"./Layer-B8X62ydZ.js";import"./Curve-Dzvz9fcR.js";import"./types-Dm5MiaO6.js";import"./step-bdsSRhdc.js";import"./path-BBMZd4YL.js";import"./dataEntryStyles-Dx0Jw4_O.js";import"./Label-BrSQqCox.js";import"./Text-tFf-f9ZE.js";import"./ZIndexLayer-BGFxr7P5.js";import"./ActivePoints-RgQRp8pv.js";import"./Dot-DHBJ3ppt.js";import"./activeStyles-BFjvthGj.js";import"./useAnimationId-C0oYzXNE.js";import"./Symbols-D-dFz4bt.js";import"./symbol-Dl68kvaC.js";import"./ErrorBarContext-D28u5R7_.js";import"./SetGraphicalItem-DeWBjRiH.js";import"./ActiveShapeUtils-FNrt3Wim.js";import"./useEffectiveDataKey-CGEhBy_z.js";import"./CartesianAxis-Brq-Yqlg.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./isBuffer-AZzsDYE7.js";import"./getUniqPayload-Dw8EAe8f.js";import"./uniqBy-CiL90nVr.js";import"./iteratee-g6FGlWKN.js";import"./isArguments-yB-y1yaH.js";import"./Cross-CzSz9p-e.js";import"./Rectangle-Cjl3szvk.js";import"./util-Dxo8gN5i.js";import"./Sector-B9Id6pgr.js";const we={argTypes:m,component:a},r={name:"Simple",render:t=>{const[f,o]=i.useState(!1),k=i.useCallback(()=>{o(!0)},[o]),L=i.useCallback(()=>{o(!1)},[o]);return e.createElement(C,{width:"100%",height:400},e.createElement(a,{...t},e.createElement(s,{onMouseEnter:k,onMouseLeave:L,dataKey:"uv",strokeWidth:f?8:4,animationDuration:5e3})))},args:{...y(m),data:A}},n={render:t=>e.createElement("div",null,e.createElement(a,{...t,id:"BookOne",className:"BookOne"},e.createElement(s,{isAnimationActive:!1,name:"BookOne",type:"monotone",dataKey:"uv",stroke:"#111"}),e.createElement(p,{dataKey:"name"}),e.createElement(c,{active:!0})),e.createElement(a,{...t,id:"BookTwo",className:"BookTwo"},e.createElement(s,{isAnimationActive:!1,name:"BookTwo",type:"monotone",dataKey:"uv",stroke:"#ff7300"}),e.createElement(p,{dataKey:"name"}),e.createElement(c,null))),args:{...y(m),data:A,syncId:"example-syncId",width:400,height:400}},Ke=["API","SynchronizedTooltip"];var d,l,u;r.parameters={...r.parameters,docs:{...(d=r.parameters)==null?void 0:d.docs,source:{originalSource:`{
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

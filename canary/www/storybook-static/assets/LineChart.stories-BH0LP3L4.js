import{r as i,R as e}from"./iframe-OjOHNDdg.js";import{L as m}from"./LineChartArgs-_4Tl32i6.js";import{g as y}from"./utils-ePvtT4un.js";import{p as A}from"./Page-Cj8EiXz7.js";import{L as a}from"./LineChart-DUIFQdbK.js";import{R as C}from"./zIndexSlice-Dfxo36Wg.js";import{L as s}from"./Line-CKeSPFNM.js";import{X as p}from"./XAxis-_zLaSDpU.js";import{T as c}from"./Tooltip-kxB7IAne.js";import"./preload-helper-Dp1pzeXC.js";import"./RechartsWrapper-CLalLxnl.js";import"./resolveDefaultProps-84XZ6GW1.js";import"./get-cmkoey9f.js";import"./axisSelectors-DKTJkEvF.js";import"./redux-toolkit.esm-DDZTPaYE.js";import"./index-C5p6eujf.js";import"./index-CoIEx2NH.js";import"./polarAxisSelectors-DmTRxYoY.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-BYvDOzHo.js";import"./index-D5NzgEnj.js";import"./index-DfvG2a3C.js";import"./renderedTicksSlice-CtaBfb6T.js";import"./index-Btalq1Y7.js";import"./fillDefinitions-BBQoItyl.js";import"./CartesianChart-CeCaCIDm.js";import"./chartDataContext-sBe6e4AX.js";import"./CategoricalChart-dao3ZN3z.js";import"./getRadiusAndStrokeWidthFromDot-BYGFhxTA.js";import"./Layer-B41CiNVH.js";import"./Curve-BCHXKs6D.js";import"./types-Bw6lI5Fv.js";import"./step-CNco5hHl.js";import"./path-BBMZd4YL.js";import"./useZoomAwareAnimation-DX7wPLiR.js";import"./dataEntryStyles-Dlqv29lt.js";import"./Label-C_FM9OHe.js";import"./Text-CnglbL_E.js";import"./ZIndexLayer-CMxm8wfW.js";import"./ActivePoints-BKiBGMUC.js";import"./Dot-ICxoRqLn.js";import"./activeStyles-D2KQofY9.js";import"./useAnimationId-DoxnEJQD.js";import"./Symbols-Bf8XSI4o.js";import"./symbol-CIRyXCIe.js";import"./ErrorBarContext-ZIiXolko.js";import"./SetGraphicalItem-5otbSzz5.js";import"./ActiveShapeUtils-Dih5sKGT.js";import"./useEffectiveDataKey-U0ycUmLc.js";import"./CartesianAxis-BHIXckrz.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./isBuffer-4us00J3R.js";import"./getUniqPayload-CuGCW8Ql.js";import"./uniqBy-BQdp0tAn.js";import"./iteratee-BQX0Fq4I.js";import"./isArguments-D_mRQkS-.js";import"./Cross-DL4HpmM3.js";import"./Rectangle-7boImCFx.js";import"./util-Dxo8gN5i.js";import"./Sector-Q9yG-AiD.js";const Ke={argTypes:m,component:a},r={name:"Simple",render:t=>{const[f,o]=i.useState(!1),k=i.useCallback(()=>{o(!0)},[o]),L=i.useCallback(()=>{o(!1)},[o]);return e.createElement(C,{width:"100%",height:400},e.createElement(a,{...t},e.createElement(s,{onMouseEnter:k,onMouseLeave:L,dataKey:"uv",strokeWidth:f?8:4,animationDuration:5e3})))},args:{...y(m),data:A}},n={render:t=>e.createElement("div",null,e.createElement(a,{...t,id:"BookOne",className:"BookOne"},e.createElement(s,{isAnimationActive:!1,name:"BookOne",type:"monotone",dataKey:"uv",stroke:"#111"}),e.createElement(p,{dataKey:"name"}),e.createElement(c,{active:!0})),e.createElement(a,{...t,id:"BookTwo",className:"BookTwo"},e.createElement(s,{isAnimationActive:!1,name:"BookTwo",type:"monotone",dataKey:"uv",stroke:"#ff7300"}),e.createElement(p,{dataKey:"name"}),e.createElement(c,null))),args:{...y(m),data:A,syncId:"example-syncId",width:400,height:400}},Oe=["API","SynchronizedTooltip"];var d,l,u;r.parameters={...r.parameters,docs:{...(d=r.parameters)==null?void 0:d.docs,source:{originalSource:`{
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

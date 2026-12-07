import{r as i,R as e}from"./iframe-DV7-KJSx.js";import{L as m}from"./LineChartArgs-RxgmzGgS.js";import{g as y}from"./utils-ePvtT4un.js";import{p as A}from"./Page-Cj8EiXz7.js";import{L as a}from"./LineChart-CZoin-F0.js";import{R as C}from"./zIndexSlice-BX-FNFKo.js";import{L as s}from"./Line-CApTR9wR.js";import{X as p}from"./XAxis-CWg10vwF.js";import{T as c}from"./Tooltip-S1EQ3zYh.js";import"./preload-helper-Dp1pzeXC.js";import"./RechartsWrapper-B_NxzQRx.js";import"./resolveDefaultProps-D9KwF8z6.js";import"./get-cmkoey9f.js";import"./axisSelectors-D6iD5DXq.js";import"./redux-toolkit.esm-CTvN3wE2.js";import"./index-plkk5vgN.js";import"./index-DhnASElW.js";import"./polarAxisSelectors-rRjvEIYq.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-Dk7V-rFc.js";import"./index-DtVVjHqx.js";import"./index-BOJpi634.js";import"./renderedTicksSlice-DNVUfpXw.js";import"./index-C7d3wQaH.js";import"./fillDefinitions-CKTX8Tg1.js";import"./CartesianChart-B-A2zarN.js";import"./chartDataContext-CWZz3HuY.js";import"./CategoricalChart-BS2Sd1SW.js";import"./getRadiusAndStrokeWidthFromDot-Dy_APaZE.js";import"./Layer-WnYy3uL7.js";import"./Curve-BTdYZY5e.js";import"./types-B40HeHlZ.js";import"./step-CFKiNRYt.js";import"./path-BBMZd4YL.js";import"./useZoomAwareAnimation-lC40LMy4.js";import"./dataEntryStyles-S7Caorka.js";import"./Label-B9gyEyJe.js";import"./Text-DE_W-Fa1.js";import"./ZIndexLayer-BHa7X-10.js";import"./ActivePoints-JZYnSVcK.js";import"./Dot-BbTJ-Ckj.js";import"./activeStyles-C-aYWAFP.js";import"./useAnimationId-BJnVgzhV.js";import"./Symbols--PLDsx3C.js";import"./symbol-Clm1PgNH.js";import"./ErrorBarContext-D75ubHHR.js";import"./SetGraphicalItem-B50L_B__.js";import"./ActiveShapeUtils-BostS4sA.js";import"./useEffectiveDataKey-DNc5fRdV.js";import"./CartesianAxis-DJMFNrOM.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./isBuffer-4us00J3R.js";import"./getUniqPayload-CoFXUqrN.js";import"./uniqBy-BLirxoNh.js";import"./iteratee-Db5Ik611.js";import"./isArguments-D_mRQkS-.js";import"./Cross-U9q7lmor.js";import"./Rectangle-DA1CxwdS.js";import"./util-Dxo8gN5i.js";import"./Sector-DVQcn0u9.js";const Ke={argTypes:m,component:a},r={name:"Simple",render:t=>{const[f,o]=i.useState(!1),k=i.useCallback(()=>{o(!0)},[o]),L=i.useCallback(()=>{o(!1)},[o]);return e.createElement(C,{width:"100%",height:400},e.createElement(a,{...t},e.createElement(s,{onMouseEnter:k,onMouseLeave:L,dataKey:"uv",strokeWidth:f?8:4,animationDuration:5e3})))},args:{...y(m),data:A}},n={render:t=>e.createElement("div",null,e.createElement(a,{...t,id:"BookOne",className:"BookOne"},e.createElement(s,{isAnimationActive:!1,name:"BookOne",type:"monotone",dataKey:"uv",stroke:"#111"}),e.createElement(p,{dataKey:"name"}),e.createElement(c,{active:!0})),e.createElement(a,{...t,id:"BookTwo",className:"BookTwo"},e.createElement(s,{isAnimationActive:!1,name:"BookTwo",type:"monotone",dataKey:"uv",stroke:"#ff7300"}),e.createElement(p,{dataKey:"name"}),e.createElement(c,null))),args:{...y(m),data:A,syncId:"example-syncId",width:400,height:400}},Oe=["API","SynchronizedTooltip"];var d,l,u;r.parameters={...r.parameters,docs:{...(d=r.parameters)==null?void 0:d.docs,source:{originalSource:`{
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

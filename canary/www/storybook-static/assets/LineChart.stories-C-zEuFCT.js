import{r as i,R as e}from"./iframe-CAXHLAnR.js";import{L as m}from"./LineChartArgs-BLaR67-W.js";import{g as y}from"./utils-ePvtT4un.js";import{p as A}from"./Page-Cj8EiXz7.js";import{L as a}from"./LineChart-nu3llyxp.js";import{R as C}from"./zIndexSlice-MJi458UF.js";import{L as s}from"./Line-CUhVYrXG.js";import{X as p}from"./XAxis-DzR4dUHn.js";import{T as c}from"./Tooltip-BxGTwNzG.js";import"./preload-helper-Dp1pzeXC.js";import"./RechartsWrapper-C9WTjUsq.js";import"./resolveDefaultProps-CeeDkjTw.js";import"./get-DkFe6FfX.js";import"./axisSelectors-DCSXtLVW.js";import"./redux-toolkit.esm-DhGvsB6V.js";import"./index-BavGT3tO.js";import"./index-CzklEebF.js";import"./viewport-Brz1_Wtm.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-Dlnc71xB.js";import"./index-DTB358v6.js";import"./index-Vwc1S0ww.js";import"./renderedTicksSlice-2x1vLsg8.js";import"./index-b9AlV5AV.js";import"./fillDefinitions-CdA5GSSD.js";import"./CartesianChart-BpPt5egd.js";import"./chartDataContext-CJQO9LKg.js";import"./CategoricalChart-CC0x8QhB.js";import"./once-Cymp7K-m.js";import"./Layer-C2pGoH1E.js";import"./Curve-B1Ncs7nQ.js";import"./types-IXvhTxbk.js";import"./step-CzS52J2q.js";import"./path-BBMZd4YL.js";import"./zoomAnimationRegistry-CeJPIjrG.js";import"./useAnimationId-CTKUVdI3.js";import"./dataEntryStyles-BFNkFS5z.js";import"./Label-OIR7H3cA.js";import"./Text-C2IaCBDk.js";import"./ZIndexLayer-DLGez4wj.js";import"./ActivePoints-CBeZPoQd.js";import"./Dot-CCO5tm9r.js";import"./Symbols-CUsC7u_O.js";import"./symbol-BbGE7LWY.js";import"./activeStyles-C_XZtyyM.js";import"./ErrorBarContext-DKoOGZ91.js";import"./SetGraphicalItem-D9UKuU_A.js";import"./useIsDotOffScreen-CcqQBvvO.js";import"./ActiveShapeUtils-BvV1ywGn.js";import"./useEffectiveDataKey-DYBicL4V.js";import"./CartesianAxis-DNQHELfX.js";import"./tags-1ets24TJ.js";import"./getTicks-Di59i6-O.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./Cross-B_JZ84Nn.js";import"./Rectangle-DhhHGiLD.js";import"./util-Dxo8gN5i.js";import"./Sector-CFJ2onLy.js";const Ke={argTypes:m,component:a},r={name:"Simple",render:t=>{const[f,o]=i.useState(!1),k=i.useCallback(()=>{o(!0)},[o]),L=i.useCallback(()=>{o(!1)},[o]);return e.createElement(C,{width:"100%",height:400},e.createElement(a,{...t},e.createElement(s,{onMouseEnter:k,onMouseLeave:L,dataKey:"uv",strokeWidth:f?8:4,animationDuration:5e3})))},args:{...y(m),data:A}},n={render:t=>e.createElement("div",null,e.createElement(a,{...t,id:"BookOne",className:"BookOne"},e.createElement(s,{isAnimationActive:!1,name:"BookOne",type:"monotone",dataKey:"uv",stroke:"#111"}),e.createElement(p,{dataKey:"name"}),e.createElement(c,{active:!0})),e.createElement(a,{...t,id:"BookTwo",className:"BookTwo"},e.createElement(s,{isAnimationActive:!1,name:"BookTwo",type:"monotone",dataKey:"uv",stroke:"#ff7300"}),e.createElement(p,{dataKey:"name"}),e.createElement(c,null))),args:{...y(m),data:A,syncId:"example-syncId",width:400,height:400}},Oe=["API","SynchronizedTooltip"];var d,l,u;r.parameters={...r.parameters,docs:{...(d=r.parameters)==null?void 0:d.docs,source:{originalSource:`{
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

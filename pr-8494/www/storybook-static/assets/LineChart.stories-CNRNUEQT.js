import{r as i,R as e}from"./iframe-BBMn1sxJ.js";import{L as m}from"./LineChartArgs-RxgmzGgS.js";import{g as y}from"./utils-ePvtT4un.js";import{p as A}from"./Page-Cj8EiXz7.js";import{L as a}from"./LineChart-DglWRgGJ.js";import{R as C}from"./zIndexSlice-BsYm3ca8.js";import{L as s}from"./Line-1Tk7TO-4.js";import{X as p}from"./XAxis-nr-TMtuL.js";import{T as c}from"./Tooltip-DiZGpF8m.js";import"./preload-helper-Dp1pzeXC.js";import"./RechartsWrapper-BsZdc5Cy.js";import"./resolveDefaultProps-D1RmXFzF.js";import"./get-cmkoey9f.js";import"./axisSelectors-DK-i1GTJ.js";import"./redux-toolkit.esm-CazJxYIw.js";import"./index-DCXpTumE.js";import"./index-CmARLYLX.js";import"./polarAxisSelectors-BZAPUgQG.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-B2-3Q3Bt.js";import"./index-Cu_yUqPy.js";import"./index-BhEOFIYq.js";import"./renderedTicksSlice-C9sIDMrY.js";import"./index-BqcaAYTD.js";import"./fillDefinitions-CTa9QSD1.js";import"./CartesianChart-CE8V7v6N.js";import"./chartDataContext-BEM04aSA.js";import"./CategoricalChart-bIOYmOUA.js";import"./getRadiusAndStrokeWidthFromDot-CtnWAUZ-.js";import"./Layer-Bky8oXn0.js";import"./Curve-Dmmo_wNe.js";import"./types-B1lFUxwx.js";import"./step-Dw86NFZ0.js";import"./path-BBMZd4YL.js";import"./useZoomAwareAnimation-DmKgQHqK.js";import"./dataEntryStyles-C7d4Ga8I.js";import"./Label-kOCJotbI.js";import"./Text-Cz9n4Zt4.js";import"./ZIndexLayer-CxD8YhiQ.js";import"./ActivePoints--plJf-15.js";import"./Dot-Ceklb5fv.js";import"./activeStyles-CkmBcNQE.js";import"./useAnimationId-DEBmBj8j.js";import"./Symbols-WtmLs2-E.js";import"./symbol-Clh_7XbM.js";import"./ErrorBarContext-CiUhG46Q.js";import"./SetGraphicalItem-DiduNBlw.js";import"./ActiveShapeUtils-EKLN1X_D.js";import"./useEffectiveDataKey-C1Ryc0Zq.js";import"./CartesianAxis-7dXThshP.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./isBuffer-4us00J3R.js";import"./getUniqPayload-BFASjen-.js";import"./uniqBy-DRIwSCiT.js";import"./iteratee-mcCSx28o.js";import"./isArguments-D_mRQkS-.js";import"./Cross-2px88o0V.js";import"./Rectangle-C9-epCBJ.js";import"./util-Dxo8gN5i.js";import"./Sector-BVQLFJwN.js";const Ke={argTypes:m,component:a},r={name:"Simple",render:t=>{const[f,o]=i.useState(!1),k=i.useCallback(()=>{o(!0)},[o]),L=i.useCallback(()=>{o(!1)},[o]);return e.createElement(C,{width:"100%",height:400},e.createElement(a,{...t},e.createElement(s,{onMouseEnter:k,onMouseLeave:L,dataKey:"uv",strokeWidth:f?8:4,animationDuration:5e3})))},args:{...y(m),data:A}},n={render:t=>e.createElement("div",null,e.createElement(a,{...t,id:"BookOne",className:"BookOne"},e.createElement(s,{isAnimationActive:!1,name:"BookOne",type:"monotone",dataKey:"uv",stroke:"#111"}),e.createElement(p,{dataKey:"name"}),e.createElement(c,{active:!0})),e.createElement(a,{...t,id:"BookTwo",className:"BookTwo"},e.createElement(s,{isAnimationActive:!1,name:"BookTwo",type:"monotone",dataKey:"uv",stroke:"#ff7300"}),e.createElement(p,{dataKey:"name"}),e.createElement(c,null))),args:{...y(m),data:A,syncId:"example-syncId",width:400,height:400}},Oe=["API","SynchronizedTooltip"];var d,l,u;r.parameters={...r.parameters,docs:{...(d=r.parameters)==null?void 0:d.docs,source:{originalSource:`{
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

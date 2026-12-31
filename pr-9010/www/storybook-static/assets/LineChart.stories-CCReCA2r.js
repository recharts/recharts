import{r as i,R as e}from"./iframe-DOFXBUHC.js";import{L as m}from"./LineChartArgs-BLaR67-W.js";import{g as y}from"./utils-ePvtT4un.js";import{p as A}from"./Page-Cj8EiXz7.js";import{L as a}from"./LineChart-CZeP1Hq7.js";import{R as C}from"./zIndexSlice-CRbPziY0.js";import{L as s}from"./Line-BMAQhuLJ.js";import{X as p}from"./XAxis-CMHs6tXJ.js";import{T as c}from"./Tooltip-CTI0zdvS.js";import"./preload-helper-Dp1pzeXC.js";import"./RechartsWrapper-C3hf4TPu.js";import"./resolveDefaultProps-C6UvMeQz.js";import"./get-DkFe6FfX.js";import"./axisSelectors-Qg4Mp-0P.js";import"./redux-toolkit.esm-C7KX7jYx.js";import"./index-BW89aQyO.js";import"./index-D5_-e1Oz.js";import"./viewport-DXhPeylc.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-Dlnc71xB.js";import"./index-Bj70pP2N.js";import"./index-BSg0n_5S.js";import"./renderedTicksSlice-0rA5DK-n.js";import"./index-BNjXr2vn.js";import"./fillDefinitions-DtBPar-K.js";import"./CartesianChart-C5_HzZiC.js";import"./chartDataContext-xqTdmFEK.js";import"./CategoricalChart-CTgFpcTU.js";import"./once-Cymp7K-m.js";import"./Layer-CWz3nSCI.js";import"./Curve-DrtDPutl.js";import"./types-ByodU_vx.js";import"./step-CmhrrOkn.js";import"./path-BBMZd4YL.js";import"./zoomAnimationRegistry-C6rfwx3T.js";import"./useAnimationId-bDF2df1P.js";import"./dataEntryStyles-B2aTvo1A.js";import"./Label-Baf5i-rt.js";import"./Text-BwBxeqXo.js";import"./ZIndexLayer-DHoUqX5-.js";import"./ActivePoints-CyFDICuS.js";import"./Dot-Bw0j5Usk.js";import"./Symbols-C8KMTkE2.js";import"./symbol-RmSAtndt.js";import"./activeStyles-DpOhk2Cj.js";import"./ErrorBarContext-bU43SUoB.js";import"./SetGraphicalItem-DC1lCmSE.js";import"./useIsDotOffScreen-C8ratADd.js";import"./ActiveShapeUtils-aK8Q3Fth.js";import"./useEffectiveDataKey-pxhFCUx2.js";import"./CartesianAxis-Bd6ttHxq.js";import"./tags-1ets24TJ.js";import"./getTicks-BC1GB_En.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./Cross-AYb4Heth.js";import"./Rectangle-DiIIumQ8.js";import"./util-Dxo8gN5i.js";import"./Sector-C1cOcRIy.js";const Ke={argTypes:m,component:a},r={name:"Simple",render:t=>{const[f,o]=i.useState(!1),k=i.useCallback(()=>{o(!0)},[o]),L=i.useCallback(()=>{o(!1)},[o]);return e.createElement(C,{width:"100%",height:400},e.createElement(a,{...t},e.createElement(s,{onMouseEnter:k,onMouseLeave:L,dataKey:"uv",strokeWidth:f?8:4,animationDuration:5e3})))},args:{...y(m),data:A}},n={render:t=>e.createElement("div",null,e.createElement(a,{...t,id:"BookOne",className:"BookOne"},e.createElement(s,{isAnimationActive:!1,name:"BookOne",type:"monotone",dataKey:"uv",stroke:"#111"}),e.createElement(p,{dataKey:"name"}),e.createElement(c,{active:!0})),e.createElement(a,{...t,id:"BookTwo",className:"BookTwo"},e.createElement(s,{isAnimationActive:!1,name:"BookTwo",type:"monotone",dataKey:"uv",stroke:"#ff7300"}),e.createElement(p,{dataKey:"name"}),e.createElement(c,null))),args:{...y(m),data:A,syncId:"example-syncId",width:400,height:400}},Oe=["API","SynchronizedTooltip"];var d,l,u;r.parameters={...r.parameters,docs:{...(d=r.parameters)==null?void 0:d.docs,source:{originalSource:`{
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

import{r as i,R as e}from"./iframe-Cw3eybZn.js";import{L as m}from"./LineChartArgs-BLaR67-W.js";import{g as y}from"./utils-ePvtT4un.js";import{p as A}from"./Page-Cj8EiXz7.js";import{L as a}from"./LineChart-BDe7bDUg.js";import{R as C}from"./zIndexSlice-BqufBBMC.js";import{L as s}from"./Line-DLll9n0X.js";import{X as p}from"./XAxis-BM9mfYuA.js";import{T as c}from"./Tooltip-Dty_7-1H.js";import"./preload-helper-Dp1pzeXC.js";import"./RechartsWrapper-k9Ug3D7N.js";import"./resolveDefaultProps-eD9d_170.js";import"./get-DkFe6FfX.js";import"./axisSelectors-CvTRqI8b.js";import"./redux-toolkit.esm-x5Uhypwh.js";import"./index-CcCCrg1D.js";import"./index-CaPxOSck.js";import"./viewport-C883Fu3Q.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-Dlnc71xB.js";import"./index-BDSK_wQe.js";import"./index-Dq9WxAOQ.js";import"./renderedTicksSlice-BD5zssVB.js";import"./index-CWK_WZLH.js";import"./fillDefinitions-DPc3l0F2.js";import"./CartesianChart-Dsxb_vDz.js";import"./chartDataContext-CO4wxn87.js";import"./CategoricalChart-CNIdgEch.js";import"./once-Cymp7K-m.js";import"./Layer-Dw04Jrgs.js";import"./Curve-BIIQxB4Y.js";import"./types-9uaMAelZ.js";import"./step-DzjUA3xx.js";import"./path-BBMZd4YL.js";import"./zoomAnimationRegistry-PlOo1snV.js";import"./useAnimationId-DVwRepP6.js";import"./dataEntryStyles-Bv2j5Q8v.js";import"./Label-Gi8qd8Vk.js";import"./Text-FYLtAcn7.js";import"./ZIndexLayer-DfdbYqAs.js";import"./ActivePoints-DXb2Z3pw.js";import"./Dot-ChwgvZNQ.js";import"./Symbols-B0oPPxr9.js";import"./symbol-CLJ2Wd0A.js";import"./activeStyles-CoWeZqrH.js";import"./ErrorBarContext-Bj9eFZXy.js";import"./SetGraphicalItem-B1zXnIAx.js";import"./useIsDotOffScreen-DfkYo9Kz.js";import"./ActiveShapeUtils-B38x4-An.js";import"./useEffectiveDataKey-CbwlG9FR.js";import"./CartesianAxis-CrMEmYHy.js";import"./tags-1ets24TJ.js";import"./getTicks-CTflX2oY.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./Cross-BEVP1Yic.js";import"./Rectangle-D-9czPkM.js";import"./util-Dxo8gN5i.js";import"./Sector-nHmPVtV1.js";const Ke={argTypes:m,component:a},r={name:"Simple",render:t=>{const[f,o]=i.useState(!1),k=i.useCallback(()=>{o(!0)},[o]),L=i.useCallback(()=>{o(!1)},[o]);return e.createElement(C,{width:"100%",height:400},e.createElement(a,{...t},e.createElement(s,{onMouseEnter:k,onMouseLeave:L,dataKey:"uv",strokeWidth:f?8:4,animationDuration:5e3})))},args:{...y(m),data:A}},n={render:t=>e.createElement("div",null,e.createElement(a,{...t,id:"BookOne",className:"BookOne"},e.createElement(s,{isAnimationActive:!1,name:"BookOne",type:"monotone",dataKey:"uv",stroke:"#111"}),e.createElement(p,{dataKey:"name"}),e.createElement(c,{active:!0})),e.createElement(a,{...t,id:"BookTwo",className:"BookTwo"},e.createElement(s,{isAnimationActive:!1,name:"BookTwo",type:"monotone",dataKey:"uv",stroke:"#ff7300"}),e.createElement(p,{dataKey:"name"}),e.createElement(c,null))),args:{...y(m),data:A,syncId:"example-syncId",width:400,height:400}},Oe=["API","SynchronizedTooltip"];var d,l,u;r.parameters={...r.parameters,docs:{...(d=r.parameters)==null?void 0:d.docs,source:{originalSource:`{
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

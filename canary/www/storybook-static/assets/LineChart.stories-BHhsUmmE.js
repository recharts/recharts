import{r as i,R as e}from"./iframe-BVdCKZku.js";import{L as m}from"./LineChartArgs-RxgmzGgS.js";import{g as y}from"./utils-ePvtT4un.js";import{p as A}from"./Page-Cj8EiXz7.js";import{L as a}from"./LineChart-D3s-7cPg.js";import{R as C}from"./zIndexSlice-CO_nUGIK.js";import{L as s}from"./Line-Bhuf6k5K.js";import{X as p}from"./XAxis-BQYu94fT.js";import{T as c}from"./Tooltip-CK-hbIPD.js";import"./preload-helper-Dp1pzeXC.js";import"./RechartsWrapper-BUovC0-P.js";import"./resolveDefaultProps-DfkkG09j.js";import"./get-cmkoey9f.js";import"./axisSelectors-Z4cUWYO0.js";import"./redux-toolkit.esm-Bb6Ef8LR.js";import"./index-DYdmZDxk.js";import"./index-yKtNWIn0.js";import"./polarAxisSelectors-BUFR-vLK.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DqgpFQsL.js";import"./index-Crdy0MWb.js";import"./index-DKIp_5IQ.js";import"./renderedTicksSlice-DiBQlYUc.js";import"./index-D_uLUPvZ.js";import"./fillDefinitions-Dx6wMrnC.js";import"./CartesianChart-DmCkMRy0.js";import"./chartDataContext-Bd8LXhAI.js";import"./CategoricalChart-BESKUr_9.js";import"./getRadiusAndStrokeWidthFromDot-B8gow6a8.js";import"./Layer-DHDG8iMv.js";import"./Curve-CooBaIS8.js";import"./types-DuXLGCKG.js";import"./step-jyEXphYK.js";import"./path-BBMZd4YL.js";import"./useZoomAwareAnimation-DF9RBbWp.js";import"./dataEntryStyles-CSLewjLV.js";import"./Label-8YutG7Ne.js";import"./Text-BiT9ta0t.js";import"./ZIndexLayer-BZxW5GlQ.js";import"./ActivePoints-D4HYifTh.js";import"./Dot-CPVm8YRx.js";import"./activeStyles-BRIpv1V1.js";import"./useAnimationId-BpQP448V.js";import"./Symbols-B4DK3xWc.js";import"./symbol-DYkFeodC.js";import"./ErrorBarContext-C-stj6gC.js";import"./SetGraphicalItem-BnfWv_oH.js";import"./ActiveShapeUtils-BQSjjBpt.js";import"./useEffectiveDataKey-CEZsmprs.js";import"./CartesianAxis-OccumB9-.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./isBuffer-4us00J3R.js";import"./getUniqPayload-B8eSWIhI.js";import"./uniqBy-WvJ8tWQK.js";import"./iteratee-Dz2VyGVo.js";import"./isArguments-D_mRQkS-.js";import"./Cross-BSWluddt.js";import"./Rectangle-C_o80Hd2.js";import"./util-Dxo8gN5i.js";import"./Sector-CuSFufMQ.js";const Ke={argTypes:m,component:a},r={name:"Simple",render:t=>{const[f,o]=i.useState(!1),k=i.useCallback(()=>{o(!0)},[o]),L=i.useCallback(()=>{o(!1)},[o]);return e.createElement(C,{width:"100%",height:400},e.createElement(a,{...t},e.createElement(s,{onMouseEnter:k,onMouseLeave:L,dataKey:"uv",strokeWidth:f?8:4,animationDuration:5e3})))},args:{...y(m),data:A}},n={render:t=>e.createElement("div",null,e.createElement(a,{...t,id:"BookOne",className:"BookOne"},e.createElement(s,{isAnimationActive:!1,name:"BookOne",type:"monotone",dataKey:"uv",stroke:"#111"}),e.createElement(p,{dataKey:"name"}),e.createElement(c,{active:!0})),e.createElement(a,{...t,id:"BookTwo",className:"BookTwo"},e.createElement(s,{isAnimationActive:!1,name:"BookTwo",type:"monotone",dataKey:"uv",stroke:"#ff7300"}),e.createElement(p,{dataKey:"name"}),e.createElement(c,null))),args:{...y(m),data:A,syncId:"example-syncId",width:400,height:400}},Oe=["API","SynchronizedTooltip"];var d,l,u;r.parameters={...r.parameters,docs:{...(d=r.parameters)==null?void 0:d.docs,source:{originalSource:`{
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

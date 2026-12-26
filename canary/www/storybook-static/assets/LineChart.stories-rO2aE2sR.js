import{r as i,R as e}from"./iframe-b3c8XMiK.js";import{L as m}from"./LineChartArgs-BLaR67-W.js";import{g as y}from"./utils-ePvtT4un.js";import{p as A}from"./Page-Cj8EiXz7.js";import{L as a}from"./LineChart-C55SlqQO.js";import{R as C}from"./zIndexSlice-DqdzlU5T.js";import{L as s}from"./Line-ooO-JtJy.js";import{X as p}from"./XAxis-Hr2Wlf_k.js";import{T as c}from"./Tooltip-pWxB3XT3.js";import"./preload-helper-Dp1pzeXC.js";import"./RechartsWrapper-Cf3noB5M.js";import"./resolveDefaultProps-DyuGKWBj.js";import"./get-DkFe6FfX.js";import"./axisSelectors-BRgO3YR_.js";import"./redux-toolkit.esm-BYJPbco8.js";import"./index-NGkegpS8.js";import"./index-CYp_lvou.js";import"./viewport-BqJNacLo.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-Dlnc71xB.js";import"./index-CyNuLLO6.js";import"./index-DvrCbR8Y.js";import"./renderedTicksSlice-BvBH3O9d.js";import"./index-Dsl9G0jq.js";import"./fillDefinitions-CZEHbT0u.js";import"./CartesianChart-4MvSQ8El.js";import"./chartDataContext-Cm78dVAo.js";import"./CategoricalChart-C22DGL23.js";import"./once-Cymp7K-m.js";import"./Layer-C3VZPYIO.js";import"./Curve-BcRsX9aD.js";import"./types-B3sod7lZ.js";import"./step-De5UXAZU.js";import"./path-BBMZd4YL.js";import"./zoomAnimationRegistry-Jj4-I-0z.js";import"./useAnimationId-DZEWFIWf.js";import"./dataEntryStyles-Cqo59t8y.js";import"./Label-3bc6Oc_9.js";import"./Text-DrakllfA.js";import"./ZIndexLayer-cIKW-WSg.js";import"./ActivePoints-DqpUZwx8.js";import"./Dot-CCDALo2-.js";import"./Symbols-DeX7mcqx.js";import"./symbol-AoOBQK-S.js";import"./activeStyles-DOIDaLfL.js";import"./ErrorBarContext-WyeJqkv9.js";import"./SetGraphicalItem-B2HacDrs.js";import"./useIsDotOffScreen-D_ZC534y.js";import"./ActiveShapeUtils-DYTQSw2y.js";import"./useEffectiveDataKey-BPvE9sCH.js";import"./CartesianAxis-YBQaZJKr.js";import"./tags-1ets24TJ.js";import"./getTicks-DRkDubB9.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./Cross-2xGpdQ1v.js";import"./Rectangle-BC9jsPZ2.js";import"./util-Dxo8gN5i.js";import"./Sector-A789gQFm.js";const Ke={argTypes:m,component:a},r={name:"Simple",render:t=>{const[f,o]=i.useState(!1),k=i.useCallback(()=>{o(!0)},[o]),L=i.useCallback(()=>{o(!1)},[o]);return e.createElement(C,{width:"100%",height:400},e.createElement(a,{...t},e.createElement(s,{onMouseEnter:k,onMouseLeave:L,dataKey:"uv",strokeWidth:f?8:4,animationDuration:5e3})))},args:{...y(m),data:A}},n={render:t=>e.createElement("div",null,e.createElement(a,{...t,id:"BookOne",className:"BookOne"},e.createElement(s,{isAnimationActive:!1,name:"BookOne",type:"monotone",dataKey:"uv",stroke:"#111"}),e.createElement(p,{dataKey:"name"}),e.createElement(c,{active:!0})),e.createElement(a,{...t,id:"BookTwo",className:"BookTwo"},e.createElement(s,{isAnimationActive:!1,name:"BookTwo",type:"monotone",dataKey:"uv",stroke:"#ff7300"}),e.createElement(p,{dataKey:"name"}),e.createElement(c,null))),args:{...y(m),data:A,syncId:"example-syncId",width:400,height:400}},Oe=["API","SynchronizedTooltip"];var d,l,u;r.parameters={...r.parameters,docs:{...(d=r.parameters)==null?void 0:d.docs,source:{originalSource:`{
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

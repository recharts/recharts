import{r as i,R as e}from"./iframe-270o8fRF.js";import{L as m}from"./LineChartArgs-CRL72UCl.js";import{g as y}from"./utils-ePvtT4un.js";import{p as A}from"./Page-Cj8EiXz7.js";import{L as a}from"./LineChart-DRU38zaV.js";import{R as C}from"./zIndexSlice-8CmFnx-v.js";import{L as s}from"./Line-CI13aGSE.js";import{X as p}from"./XAxis-DJFDqFXl.js";import{T as c}from"./Tooltip-DPGZnDqG.js";import"./preload-helper-Dp1pzeXC.js";import"./RechartsWrapper-BDP0j2r9.js";import"./resolveDefaultProps-CjLv_mo_.js";import"./get-DkFe6FfX.js";import"./axisSelectors-BHb8LXr8.js";import"./redux-toolkit.esm-C_Za_naH.js";import"./index-Cg4DUcLA.js";import"./index-DMBuWWFU.js";import"./polarAxisSelectors-BOeLI5I6.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DjXyNMUD.js";import"./index-DZg1f8yJ.js";import"./index-BIWZ481s.js";import"./renderedTicksSlice-C_BJymPs.js";import"./index-EjjQEn7K.js";import"./fillDefinitions-eQ9outAy.js";import"./CartesianChart-COOEt3_X.js";import"./chartDataContext-CENL9rBJ.js";import"./CategoricalChart-BN00J4LX.js";import"./getRadiusAndStrokeWidthFromDot-DZ_eFgeD.js";import"./Layer-WXMbdtW-.js";import"./Curve-D1aCEeY5.js";import"./types-DLlGyLV-.js";import"./step-ZL33dU4W.js";import"./path-BBMZd4YL.js";import"./useAnimationId-D-_tUqe3.js";import"./dataEntryStyles-dMse4r3n.js";import"./Label-DOzauIyW.js";import"./Text-DPdZ8_YB.js";import"./ZIndexLayer-BgdQOZcl.js";import"./ActivePoints-B7RhNNEd.js";import"./Dot-DpvaiEt1.js";import"./activeStyles-DczMtoVN.js";import"./Symbols-BZQVX96D.js";import"./symbol-BKW1wqsQ.js";import"./ErrorBarContext-B37ddQSZ.js";import"./SetGraphicalItem-Cjw1vAFu.js";import"./ActiveShapeUtils-iMnBXZ_G.js";import"./useEffectiveDataKey-Buclxaca.js";import"./CartesianAxis-D43J3HTu.js";import"./tags-1ets24TJ.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./Cross-tb7cJoHF.js";import"./Rectangle-BhyhM9g7.js";import"./util-Dxo8gN5i.js";import"./Sector-BD9iERIM.js";const Ie={argTypes:m,component:a},r={name:"Simple",render:t=>{const[f,o]=i.useState(!1),k=i.useCallback(()=>{o(!0)},[o]),L=i.useCallback(()=>{o(!1)},[o]);return e.createElement(C,{width:"100%",height:400},e.createElement(a,{...t},e.createElement(s,{onMouseEnter:k,onMouseLeave:L,dataKey:"uv",strokeWidth:f?8:4,animationDuration:5e3})))},args:{...y(m),data:A}},n={render:t=>e.createElement("div",null,e.createElement(a,{...t,id:"BookOne",className:"BookOne"},e.createElement(s,{isAnimationActive:!1,name:"BookOne",type:"monotone",dataKey:"uv",stroke:"#111"}),e.createElement(p,{dataKey:"name"}),e.createElement(c,{active:!0})),e.createElement(a,{...t,id:"BookTwo",className:"BookTwo"},e.createElement(s,{isAnimationActive:!1,name:"BookTwo",type:"monotone",dataKey:"uv",stroke:"#ff7300"}),e.createElement(p,{dataKey:"name"}),e.createElement(c,null))),args:{...y(m),data:A,syncId:"example-syncId",width:400,height:400}},Se=["API","SynchronizedTooltip"];var d,l,u;r.parameters={...r.parameters,docs:{...(d=r.parameters)==null?void 0:d.docs,source:{originalSource:`{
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
}`,...(h=(v=n.parameters)==null?void 0:v.docs)==null?void 0:h.source}}};export{r as API,n as SynchronizedTooltip,Se as __namedExportsOrder,Ie as default};

import{r as i,R as e}from"./iframe-1EwxExYG.js";import{L as m}from"./LineChartArgs-BLaR67-W.js";import{g as y}from"./utils-ePvtT4un.js";import{p as A}from"./Page-Cj8EiXz7.js";import{L as a}from"./LineChart-DGv2swlk.js";import{R as C}from"./zIndexSlice-CfzkqTYc.js";import{L as s}from"./Line-CmRiJi3e.js";import{X as p}from"./XAxis-Cqv4d4Rf.js";import{T as c}from"./Tooltip-CVGGcQWH.js";import"./preload-helper-Dp1pzeXC.js";import"./RechartsWrapper-BS79IF9X.js";import"./resolveDefaultProps-BOx579pB.js";import"./get-DkFe6FfX.js";import"./axisSelectors-DPmkpgGI.js";import"./redux-toolkit.esm-BySMXMQF.js";import"./index-DyQgmsap.js";import"./index-Dw5vzQ6z.js";import"./polarAxisSelectors-DKlZp7oG.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DjXyNMUD.js";import"./index-VXkJxkjw.js";import"./index-DgKx2zG7.js";import"./renderedTicksSlice-BTJxt3TW.js";import"./index-0Xawwcy8.js";import"./fillDefinitions-BCF3ieOA.js";import"./CartesianChart-Cqfi4l_c.js";import"./chartDataContext-Sh0f6IqM.js";import"./CategoricalChart-BRvAT8vI.js";import"./getRadiusAndStrokeWidthFromDot-CEyj8xLD.js";import"./Layer-9ucCtfHL.js";import"./Curve-BbF6wkwd.js";import"./types-BMC1dAen.js";import"./step-Cdmg9hPe.js";import"./path-BBMZd4YL.js";import"./useAnimationId-XILBT6Lg.js";import"./dataEntryStyles-DqyURduo.js";import"./Label-BtYmWQnM.js";import"./Text-Ci-cAyO3.js";import"./ZIndexLayer-DV9YueHF.js";import"./ActivePoints-LF9a9klp.js";import"./Dot-9eF74Pbe.js";import"./activeStyles-Bph5Pxuv.js";import"./Symbols-C5UV3tUC.js";import"./symbol-DHgLlUwe.js";import"./ErrorBarContext-CkqfaLF4.js";import"./SetGraphicalItem-xYY_mKWZ.js";import"./ActiveShapeUtils-zgPHoMVM.js";import"./useEffectiveDataKey-DjYU1aKU.js";import"./CartesianAxis-Ds_zISH2.js";import"./tags-1ets24TJ.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./Cross-Cdscg2lg.js";import"./Rectangle-BmlDbfZP.js";import"./util-Dxo8gN5i.js";import"./Sector-BcTx5DlB.js";const Ie={argTypes:m,component:a},r={name:"Simple",render:t=>{const[f,o]=i.useState(!1),k=i.useCallback(()=>{o(!0)},[o]),L=i.useCallback(()=>{o(!1)},[o]);return e.createElement(C,{width:"100%",height:400},e.createElement(a,{...t},e.createElement(s,{onMouseEnter:k,onMouseLeave:L,dataKey:"uv",strokeWidth:f?8:4,animationDuration:5e3})))},args:{...y(m),data:A}},n={render:t=>e.createElement("div",null,e.createElement(a,{...t,id:"BookOne",className:"BookOne"},e.createElement(s,{isAnimationActive:!1,name:"BookOne",type:"monotone",dataKey:"uv",stroke:"#111"}),e.createElement(p,{dataKey:"name"}),e.createElement(c,{active:!0})),e.createElement(a,{...t,id:"BookTwo",className:"BookTwo"},e.createElement(s,{isAnimationActive:!1,name:"BookTwo",type:"monotone",dataKey:"uv",stroke:"#ff7300"}),e.createElement(p,{dataKey:"name"}),e.createElement(c,null))),args:{...y(m),data:A,syncId:"example-syncId",width:400,height:400}},Se=["API","SynchronizedTooltip"];var d,l,u;r.parameters={...r.parameters,docs:{...(d=r.parameters)==null?void 0:d.docs,source:{originalSource:`{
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

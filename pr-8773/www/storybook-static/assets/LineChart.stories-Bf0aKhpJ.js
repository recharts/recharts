import{r as i,R as e}from"./iframe-D0D_iXrS.js";import{L as m}from"./LineChartArgs-BLaR67-W.js";import{g as y}from"./utils-ePvtT4un.js";import{p as A}from"./Page-Cj8EiXz7.js";import{L as a}from"./LineChart-BgTRoDeZ.js";import{R as C}from"./zIndexSlice-SMQN55OD.js";import{L as s}from"./Line-BHrFpZIR.js";import{X as p}from"./XAxis-ByxqVNCr.js";import{T as c}from"./Tooltip-CemnESpo.js";import"./preload-helper-Dp1pzeXC.js";import"./RechartsWrapper-C9zTm-SW.js";import"./resolveDefaultProps-CKlO2VEc.js";import"./get-DkFe6FfX.js";import"./axisSelectors-D5XIpYut.js";import"./redux-toolkit.esm-3ToEqKFE.js";import"./index-DqRTOHdo.js";import"./index-GSxUjyjS.js";import"./polarAxisSelectors-BcoSgbmX.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DjXyNMUD.js";import"./index-Dw1_4_cG.js";import"./index-Ru83-_Ir.js";import"./renderedTicksSlice-zUQq7F1x.js";import"./index-eR-k7jvF.js";import"./fillDefinitions-9B_sE2Tn.js";import"./CartesianChart-Bg4L0j1Z.js";import"./chartDataContext-Cl2_KnRN.js";import"./CategoricalChart-BU6bKDC9.js";import"./useIsDotOffScreen-D94j1s81.js";import"./dataEntryStyles-DFMJTKMj.js";import"./Label-B1jlxjMn.js";import"./Text-BVbEtUWW.js";import"./ZIndexLayer-BPFqDWvH.js";import"./Layer-BxmFr4ho.js";import"./Curve-ChCoE1EN.js";import"./types-DrDA_eMh.js";import"./step-DvENTGRF.js";import"./path-BBMZd4YL.js";import"./useAnimationId-BMtuM1n8.js";import"./ActivePoints-BOte6N28.js";import"./Dot-BhUlBK7R.js";import"./Symbols-T_21Eg6I.js";import"./symbol-DaN6_Eu0.js";import"./activeStyles-wGF8E_aH.js";import"./ErrorBarContext-Bu4s1o1F.js";import"./SetGraphicalItem-CRCrbdmo.js";import"./ActiveShapeUtils-Dr098AZ2.js";import"./useEffectiveDataKey-2w_7o8wM.js";import"./CartesianAxis-BwfaX4x2.js";import"./tags-1ets24TJ.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./Cross-LLmrIk66.js";import"./Rectangle-8VO-pwXY.js";import"./util-Dxo8gN5i.js";import"./Sector-zV8weNFt.js";const Ie={argTypes:m,component:a},r={name:"Simple",render:t=>{const[f,o]=i.useState(!1),k=i.useCallback(()=>{o(!0)},[o]),L=i.useCallback(()=>{o(!1)},[o]);return e.createElement(C,{width:"100%",height:400},e.createElement(a,{...t},e.createElement(s,{onMouseEnter:k,onMouseLeave:L,dataKey:"uv",strokeWidth:f?8:4,animationDuration:5e3})))},args:{...y(m),data:A}},n={render:t=>e.createElement("div",null,e.createElement(a,{...t,id:"BookOne",className:"BookOne"},e.createElement(s,{isAnimationActive:!1,name:"BookOne",type:"monotone",dataKey:"uv",stroke:"#111"}),e.createElement(p,{dataKey:"name"}),e.createElement(c,{active:!0})),e.createElement(a,{...t,id:"BookTwo",className:"BookTwo"},e.createElement(s,{isAnimationActive:!1,name:"BookTwo",type:"monotone",dataKey:"uv",stroke:"#ff7300"}),e.createElement(p,{dataKey:"name"}),e.createElement(c,null))),args:{...y(m),data:A,syncId:"example-syncId",width:400,height:400}},Se=["API","SynchronizedTooltip"];var d,l,u;r.parameters={...r.parameters,docs:{...(d=r.parameters)==null?void 0:d.docs,source:{originalSource:`{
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

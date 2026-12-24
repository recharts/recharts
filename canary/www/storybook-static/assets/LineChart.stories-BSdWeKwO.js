import{r as i,R as e}from"./iframe-BDaJQbzg.js";import{L as m}from"./LineChartArgs-BLaR67-W.js";import{g as y}from"./utils-ePvtT4un.js";import{p as A}from"./Page-Cj8EiXz7.js";import{L as a}from"./LineChart-CgHgbQQn.js";import{R as C}from"./zIndexSlice-BESaN0Wl.js";import{L as s}from"./Line-DIAxnDra.js";import{X as p}from"./XAxis-Vm4hOBPJ.js";import{T as c}from"./Tooltip-DYH9GNhD.js";import"./preload-helper-Dp1pzeXC.js";import"./RechartsWrapper-CM76ZKaP.js";import"./resolveDefaultProps-DsMt8h5L.js";import"./get-DkFe6FfX.js";import"./axisSelectors-CrwAckcy.js";import"./redux-toolkit.esm-yj5FGjyZ.js";import"./index-C86PXW_2.js";import"./index-N6-2Qq3v.js";import"./polarAxisSelectors-DOgS2uw_.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DjXyNMUD.js";import"./index-ChYsRLuH.js";import"./index-CIyZXlh-.js";import"./renderedTicksSlice-BAROkk03.js";import"./index-C-bj8sAu.js";import"./fillDefinitions-l4DqFYCz.js";import"./CartesianChart-D_scADem.js";import"./chartDataContext-uyUQ4toT.js";import"./CategoricalChart-DYrpxO3e.js";import"./useIsDotOffScreen-Co6lnRez.js";import"./dataEntryStyles-CkaJlbHQ.js";import"./Label-Dtc9rYB1.js";import"./Text-B4y-bwRz.js";import"./ZIndexLayer-DN7Sc_Pm.js";import"./Layer-oqrtvsn_.js";import"./Curve-tz04dRlQ.js";import"./types-BX7ln3AB.js";import"./step-CO4fJMXH.js";import"./path-BBMZd4YL.js";import"./useAnimationId-BeiQbVI8.js";import"./ActivePoints-CNUN-jab.js";import"./Dot-DLaIx6Yd.js";import"./Symbols-B-YSkEr8.js";import"./symbol-r5WrVDZr.js";import"./activeStyles-05vtQ2V_.js";import"./ErrorBarContext-C5Mfx0KN.js";import"./SetGraphicalItem-B1CdWaVo.js";import"./ActiveShapeUtils-CBP-piFr.js";import"./useEffectiveDataKey-EK6TGVgM.js";import"./CartesianAxis-CPjMqEC4.js";import"./tags-1ets24TJ.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./Cross-DdMueznt.js";import"./Rectangle-Wm8wFCRf.js";import"./util-Dxo8gN5i.js";import"./Sector-Y3fdhDrB.js";const Ie={argTypes:m,component:a},r={name:"Simple",render:t=>{const[f,o]=i.useState(!1),k=i.useCallback(()=>{o(!0)},[o]),L=i.useCallback(()=>{o(!1)},[o]);return e.createElement(C,{width:"100%",height:400},e.createElement(a,{...t},e.createElement(s,{onMouseEnter:k,onMouseLeave:L,dataKey:"uv",strokeWidth:f?8:4,animationDuration:5e3})))},args:{...y(m),data:A}},n={render:t=>e.createElement("div",null,e.createElement(a,{...t,id:"BookOne",className:"BookOne"},e.createElement(s,{isAnimationActive:!1,name:"BookOne",type:"monotone",dataKey:"uv",stroke:"#111"}),e.createElement(p,{dataKey:"name"}),e.createElement(c,{active:!0})),e.createElement(a,{...t,id:"BookTwo",className:"BookTwo"},e.createElement(s,{isAnimationActive:!1,name:"BookTwo",type:"monotone",dataKey:"uv",stroke:"#ff7300"}),e.createElement(p,{dataKey:"name"}),e.createElement(c,null))),args:{...y(m),data:A,syncId:"example-syncId",width:400,height:400}},Se=["API","SynchronizedTooltip"];var d,l,u;r.parameters={...r.parameters,docs:{...(d=r.parameters)==null?void 0:d.docs,source:{originalSource:`{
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

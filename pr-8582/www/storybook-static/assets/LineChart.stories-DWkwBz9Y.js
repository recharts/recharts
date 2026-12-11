import{r as i,R as e}from"./iframe-D8-NoLfA.js";import{L as m}from"./LineChartArgs-CRL72UCl.js";import{g as y}from"./utils-ePvtT4un.js";import{p as A}from"./Page-Cj8EiXz7.js";import{L as a}from"./LineChart-Wt4n-kBX.js";import{R as C}from"./zIndexSlice-D4UYHgTK.js";import{L as s}from"./Line-gt5mKtTD.js";import{X as p}from"./XAxis-B5nJnFsU.js";import{T as c}from"./Tooltip-BRy82oag.js";import"./preload-helper-Dp1pzeXC.js";import"./RechartsWrapper-t6vWDGyW.js";import"./resolveDefaultProps-BPQNM_lT.js";import"./get-DkFe6FfX.js";import"./axisSelectors-v64iLs1f.js";import"./redux-toolkit.esm-Bh6FWz6K.js";import"./index-CKP0M0WH.js";import"./index-BMEe_Jbl.js";import"./polarAxisSelectors-Bz-ZjeEH.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DjXyNMUD.js";import"./index-CSH26sAu.js";import"./index-Dd1ew0UR.js";import"./renderedTicksSlice-DykF-zBD.js";import"./index-JGaH97ss.js";import"./fillDefinitions-EJ1t1JN2.js";import"./CartesianChart-BmbO6eiD.js";import"./chartDataContext-TZ7X9j7T.js";import"./CategoricalChart-D_EBsSjI.js";import"./getRadiusAndStrokeWidthFromDot-C3x3a5Zw.js";import"./Layer-DlLwf0vl.js";import"./Curve-I3DfLCQs.js";import"./types-DdtgXTNE.js";import"./step-CCgac1TN.js";import"./path-BBMZd4YL.js";import"./useAnimationId-Cs7BJOBV.js";import"./dataEntryStyles-D7gcyEx8.js";import"./Label-GSNzgST3.js";import"./Text-Bot-ypy3.js";import"./ZIndexLayer-C2cgjmhu.js";import"./ActivePoints-LivapC9j.js";import"./Dot-DWR36qY_.js";import"./activeStyles-BymAE98Y.js";import"./Symbols-T84HC9R2.js";import"./symbol-CIj8Ws36.js";import"./ErrorBarContext-DtThOKDI.js";import"./SetGraphicalItem-BaBdCUUX.js";import"./ActiveShapeUtils-Bgzg-bZl.js";import"./useEffectiveDataKey-pBdSpckq.js";import"./CartesianAxis-CxAQQbqB.js";import"./tags-1ets24TJ.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./Cross-DqBiXZ7k.js";import"./Rectangle-4MysyZ6j.js";import"./util-Dxo8gN5i.js";import"./Sector-C4WXBL2q.js";const Ie={argTypes:m,component:a},r={name:"Simple",render:t=>{const[f,o]=i.useState(!1),k=i.useCallback(()=>{o(!0)},[o]),L=i.useCallback(()=>{o(!1)},[o]);return e.createElement(C,{width:"100%",height:400},e.createElement(a,{...t},e.createElement(s,{onMouseEnter:k,onMouseLeave:L,dataKey:"uv",strokeWidth:f?8:4,animationDuration:5e3})))},args:{...y(m),data:A}},n={render:t=>e.createElement("div",null,e.createElement(a,{...t,id:"BookOne",className:"BookOne"},e.createElement(s,{isAnimationActive:!1,name:"BookOne",type:"monotone",dataKey:"uv",stroke:"#111"}),e.createElement(p,{dataKey:"name"}),e.createElement(c,{active:!0})),e.createElement(a,{...t,id:"BookTwo",className:"BookTwo"},e.createElement(s,{isAnimationActive:!1,name:"BookTwo",type:"monotone",dataKey:"uv",stroke:"#ff7300"}),e.createElement(p,{dataKey:"name"}),e.createElement(c,null))),args:{...y(m),data:A,syncId:"example-syncId",width:400,height:400}},Se=["API","SynchronizedTooltip"];var d,l,u;r.parameters={...r.parameters,docs:{...(d=r.parameters)==null?void 0:d.docs,source:{originalSource:`{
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

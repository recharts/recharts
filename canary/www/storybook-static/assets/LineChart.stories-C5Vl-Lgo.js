import{r as i,R as e}from"./iframe-DNVIKvRV.js";import{L as m}from"./LineChartArgs-BLaR67-W.js";import{g as y}from"./utils-ePvtT4un.js";import{p as A}from"./Page-Cj8EiXz7.js";import{L as a}from"./LineChart-CJnYKzka.js";import{R as C}from"./zIndexSlice-EGKKax6F.js";import{L as s}from"./Line-BQ4JnC4O.js";import{X as p}from"./XAxis-Bls4w4fQ.js";import{T as c}from"./Tooltip-D3q6qndP.js";import"./preload-helper-Dp1pzeXC.js";import"./RechartsWrapper-CrOf8K3F.js";import"./resolveDefaultProps-CLKDVvrg.js";import"./get-DkFe6FfX.js";import"./axisSelectors-DY9OCNGL.js";import"./redux-toolkit.esm-Dbb46TLp.js";import"./index-BUiZeIds.js";import"./index-D1YPJHEp.js";import"./polarAxisSelectors-CJlVdb_3.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DjXyNMUD.js";import"./index-COHWr3iQ.js";import"./index-DX4PbeDL.js";import"./renderedTicksSlice-DbVQCepV.js";import"./index-Cz5wHV_f.js";import"./fillDefinitions-DkIBoTBk.js";import"./CartesianChart-BFkG_t-n.js";import"./chartDataContext-Bebyjb2Y.js";import"./CategoricalChart-eTscwbQm.js";import"./once-Cymp7K-m.js";import"./Layer-R6JCKlsr.js";import"./Curve-CH8hJ7Xe.js";import"./types-BJ1EmATB.js";import"./step-CqJ3eBrJ.js";import"./path-BBMZd4YL.js";import"./useAnimationId-DXkSVqdj.js";import"./dataEntryStyles-C_mWPzfY.js";import"./Label-Dd8TjELc.js";import"./Text-ImmwMpcx.js";import"./ZIndexLayer-Akpva6c8.js";import"./ActivePoints-DS0uORpL.js";import"./Dot-CHEBHaqF.js";import"./Symbols-BOVOTdY_.js";import"./symbol-C8bgm2wu.js";import"./activeStyles-BQO_M73m.js";import"./ErrorBarContext-Btt-N7DT.js";import"./SetGraphicalItem-CPcgKfVN.js";import"./useIsDotOffScreen-GydvIMPV.js";import"./ActiveShapeUtils-BNzq39we.js";import"./useEffectiveDataKey-CoFjAcli.js";import"./CartesianAxis-DsAHcrfS.js";import"./tags-1ets24TJ.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./Cross-CvD2DpIm.js";import"./Rectangle-rXKUPuYE.js";import"./util-Dxo8gN5i.js";import"./Sector-Cn6rhVqP.js";const Se={argTypes:m,component:a},r={name:"Simple",render:t=>{const[f,o]=i.useState(!1),k=i.useCallback(()=>{o(!0)},[o]),L=i.useCallback(()=>{o(!1)},[o]);return e.createElement(C,{width:"100%",height:400},e.createElement(a,{...t},e.createElement(s,{onMouseEnter:k,onMouseLeave:L,dataKey:"uv",strokeWidth:f?8:4,animationDuration:5e3})))},args:{...y(m),data:A}},n={render:t=>e.createElement("div",null,e.createElement(a,{...t,id:"BookOne",className:"BookOne"},e.createElement(s,{isAnimationActive:!1,name:"BookOne",type:"monotone",dataKey:"uv",stroke:"#111"}),e.createElement(p,{dataKey:"name"}),e.createElement(c,{active:!0})),e.createElement(a,{...t,id:"BookTwo",className:"BookTwo"},e.createElement(s,{isAnimationActive:!1,name:"BookTwo",type:"monotone",dataKey:"uv",stroke:"#ff7300"}),e.createElement(p,{dataKey:"name"}),e.createElement(c,null))),args:{...y(m),data:A,syncId:"example-syncId",width:400,height:400}},we=["API","SynchronizedTooltip"];var d,l,u;r.parameters={...r.parameters,docs:{...(d=r.parameters)==null?void 0:d.docs,source:{originalSource:`{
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
}`,...(h=(v=n.parameters)==null?void 0:v.docs)==null?void 0:h.source}}};export{r as API,n as SynchronizedTooltip,we as __namedExportsOrder,Se as default};

import{r as i,R as e}from"./iframe-DyFetW5w.js";import{L as m}from"./LineChartArgs-BLaR67-W.js";import{g as y}from"./utils-ePvtT4un.js";import{p as A}from"./Page-Cj8EiXz7.js";import{L as a}from"./LineChart-CjW--8yU.js";import{R as C}from"./zIndexSlice-Ddc6C3q0.js";import{L as s}from"./Line-PqTYCF-B.js";import{X as p}from"./XAxis-2VtJb8pP.js";import{T as c}from"./Tooltip-DrgRi2h3.js";import"./preload-helper-Dp1pzeXC.js";import"./RechartsWrapper-BvSwpmqt.js";import"./resolveDefaultProps-CfRCJV1q.js";import"./get-DkFe6FfX.js";import"./axisSelectors-B0_5qVWY.js";import"./redux-toolkit.esm-B1IpTwdU.js";import"./index-BQ3Rz-tG.js";import"./index-BvtZ_X-6.js";import"./polarAxisSelectors-BHm-uozl.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DjXyNMUD.js";import"./index-Cfz7Gbn2.js";import"./index-Cb8suMd7.js";import"./renderedTicksSlice-Bp82PSWx.js";import"./index-DFBoAGe5.js";import"./fillDefinitions-DE_A2Ax9.js";import"./CartesianChart-Dz_TJMaw.js";import"./chartDataContext-Cznh_SgX.js";import"./CategoricalChart-Dpx4AEX7.js";import"./useIsDotOffScreen-BjDM4I8G.js";import"./dataEntryStyles-BwPkk0U4.js";import"./Label-DLByBd9m.js";import"./Text-B6qlCO7O.js";import"./ZIndexLayer-DrJMaxo1.js";import"./Layer-CPamdrbh.js";import"./Curve-D4ux9yCy.js";import"./types-D9nOFvk5.js";import"./step-CWnz5FNz.js";import"./path-BBMZd4YL.js";import"./useAnimationId-ygHi6mF3.js";import"./ActivePoints-BBBtG2oC.js";import"./Dot-DD8vlKik.js";import"./Symbols-C3UFJadN.js";import"./symbol-BowC6ugy.js";import"./activeStyles-7VSGqtIQ.js";import"./ErrorBarContext-St-dJY5v.js";import"./SetGraphicalItem-XUjEkQZI.js";import"./ActiveShapeUtils-BYuE45s0.js";import"./useEffectiveDataKey-BINaR3Xe.js";import"./CartesianAxis-BmUBhi8Y.js";import"./tags-1ets24TJ.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./Cross-BK5EEkwD.js";import"./Rectangle-Xfkv4XB0.js";import"./util-Dxo8gN5i.js";import"./Sector-CUporAUv.js";const Ie={argTypes:m,component:a},r={name:"Simple",render:t=>{const[f,o]=i.useState(!1),k=i.useCallback(()=>{o(!0)},[o]),L=i.useCallback(()=>{o(!1)},[o]);return e.createElement(C,{width:"100%",height:400},e.createElement(a,{...t},e.createElement(s,{onMouseEnter:k,onMouseLeave:L,dataKey:"uv",strokeWidth:f?8:4,animationDuration:5e3})))},args:{...y(m),data:A}},n={render:t=>e.createElement("div",null,e.createElement(a,{...t,id:"BookOne",className:"BookOne"},e.createElement(s,{isAnimationActive:!1,name:"BookOne",type:"monotone",dataKey:"uv",stroke:"#111"}),e.createElement(p,{dataKey:"name"}),e.createElement(c,{active:!0})),e.createElement(a,{...t,id:"BookTwo",className:"BookTwo"},e.createElement(s,{isAnimationActive:!1,name:"BookTwo",type:"monotone",dataKey:"uv",stroke:"#ff7300"}),e.createElement(p,{dataKey:"name"}),e.createElement(c,null))),args:{...y(m),data:A,syncId:"example-syncId",width:400,height:400}},Se=["API","SynchronizedTooltip"];var d,l,u;r.parameters={...r.parameters,docs:{...(d=r.parameters)==null?void 0:d.docs,source:{originalSource:`{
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

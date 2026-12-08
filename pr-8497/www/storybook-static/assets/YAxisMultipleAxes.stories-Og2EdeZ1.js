import{R as t}from"./iframe-CGs80pCS.js";import{g as d}from"./utils-ePvtT4un.js";import{Y as p}from"./YAxisArgs-I2w3cHIn.js";import{Y as r}from"./YAxis-CZaMvbP8.js";import{R as l}from"./zIndexSlice-DEyeiDMi.js";import{C as x}from"./ComposedChart-BZBFZTS5.js";import{p as A}from"./Page-Cj8EiXz7.js";import{B as o}from"./Bar-DeJvWnXz.js";import{L as a}from"./Line-C7CKZlJ2.js";import{X as c}from"./XAxis-CSl9URwm.js";import{T as g}from"./Tooltip-DwdZbdAp.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-swxVbM46.js";import"./get-cmkoey9f.js";import"./Label-BpPoOZgK.js";import"./Text-CEUpqOog.js";import"./ZIndexLayer-DKL_NVIm.js";import"./index-BtDHKgZB.js";import"./index-CvRUdXvH.js";import"./PolarUtils-CTnnDHZv.js";import"./polarAxisSelectors-DKl4gruQ.js";import"./redux-toolkit.esm-CDjQbCRi.js";import"./axisSelectors-DJCFMj8s.js";import"./diverging-BohpNmMC.js";import"./CartesianAxis-42gomfHr.js";import"./Layer-DEw5ZKEv.js";import"./types-BH2OR6Ix.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./renderedTicksSlice-CTtSFtfd.js";import"./index-BuRYu_Fl.js";import"./index-BUv11hwR.js";import"./RechartsWrapper-BIGuByqD.js";import"./index-C0v2GYE6.js";import"./fillDefinitions-qROIicZH.js";import"./CartesianChart-rPxH_WTd.js";import"./chartDataContext-lb52kDsO.js";import"./CategoricalChart-B5XVdtyH.js";import"./dataEntryStyles-C7RTP3VC.js";import"./Rectangle-ZWu6rvSW.js";import"./useAnimationId-D-47MHs4.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-Ck5sLF94.js";import"./tooltipContext-DHQQZQpW.js";import"./ErrorBarContext-9wKp8w6X.js";import"./activeStyles-DLwuS5s5.js";import"./SetGraphicalItem-DBc8ut8w.js";import"./getZIndexFromUnknown-JOcoqFge.js";import"./useEffectiveDataKey-BWsFaNIW.js";import"./useZoomAwareAnimation-Bt821auy.js";import"./omit-Cq9z6T0W.js";import"./isArguments-DtOz2lZU.js";import"./getRadiusAndStrokeWidthFromDot-SPkJrp1_.js";import"./Curve-Wq00fG0Q.js";import"./step-CP2p-reP.js";import"./path-BBMZd4YL.js";import"./ActivePoints-CNrS4Du9.js";import"./Dot-djFbJuav.js";import"./Symbols-DAn-2NDT.js";import"./symbol-DtqeRBwF.js";import"./getUniqPayload-ByNBm4sm.js";import"./uniqBy-Co2CXFsi.js";import"./iteratee-DlWdZSBQ.js";import"./Cross-DDIv97IH.js";import"./Sector-BAzVrg_y.js";const Mt={component:r,argTypes:p,title:"Examples/cartesian/YAxis/WithLeftAndRightAxes"},e={render:i=>t.createElement("article",{style:{display:"flex",flexDirection:"column"}},t.createElement("div",{style:{width:"100%"}},t.createElement(l,{width:"100%",height:500},t.createElement(x,{data:A},t.createElement(o,{dataKey:"pv",fill:"red",yAxisId:"right"}),t.createElement(o,{dataKey:"uv",fill:"red",yAxisId:"right-mirror"}),t.createElement(a,{dataKey:"amt",fill:"green",yAxisId:"left"}),t.createElement(a,{dataKey:"amt",fill:"green",yAxisId:"left-mirror"}),t.createElement(c,{padding:{left:50,right:50},dataKey:"name",scale:"band"}),t.createElement(r,{...i,yAxisId:"left",orientation:"left",domain:["dataMin-20","dataMax"]}),t.createElement(r,{...i,yAxisId:"left-mirror",orientation:"left",mirror:!0,tickCount:8}),t.createElement(r,{...i,yAxisId:"right",orientation:"right",domain:["dataMin-20","dataMax"]}),t.createElement(r,{...i,yAxisId:"right-mirror",orientation:"right",mirror:!0,tickCount:20}),t.createElement(g,null)))),t.createElement("h4",null,`When an AxisId is specified on all provided axes of one type (XAxis, YAxis, ZAxis), recharts requires a
      {x,y,z}AxisId on the corresponding graphical element`)),args:d(p)},Rt=["WithLeftAndRightAxes"];var n,m,s;e.parameters={...e.parameters,docs:{...(n=e.parameters)==null?void 0:n.docs,source:{originalSource:`{
  render: (args: Args) => {
    return <article style={{
      display: 'flex',
      flexDirection: 'column'
    }}>
        <div style={{
        width: '100%'
      }}>
          <ResponsiveContainer width="100%" height={500}>
            <ComposedChart data={pageData}>
              <Bar dataKey="pv" fill="red" yAxisId="right" />
              <Bar dataKey="uv" fill="red" yAxisId="right-mirror" />
              <Line dataKey="amt" fill="green" yAxisId="left" />
              <Line dataKey="amt" fill="green" yAxisId="left-mirror" />

              <XAxis padding={{
              left: 50,
              right: 50
            }} dataKey="name" scale="band" />
              <YAxis {...args} yAxisId="left" orientation="left" domain={['dataMin-20', 'dataMax']} />
              <YAxis {...args} yAxisId="left-mirror" orientation="left" mirror tickCount={8} />
              <YAxis {...args} yAxisId="right" orientation="right" domain={['dataMin-20', 'dataMax']} />
              <YAxis {...args} yAxisId="right-mirror" orientation="right" mirror tickCount={20} />

              <Tooltip />
            </ComposedChart>
          </ResponsiveContainer>
        </div>
        <h4>
          {\`When an AxisId is specified on all provided axes of one type (XAxis, YAxis, ZAxis), recharts requires a
      {x,y,z}AxisId on the corresponding graphical element\`}
        </h4>
      </article>;
  },
  args: getStoryArgsFromArgsTypesObject(YAxisArgs)
}`,...(s=(m=e.parameters)==null?void 0:m.docs)==null?void 0:s.source}}};export{e as WithLeftAndRightAxes,Rt as __namedExportsOrder,Mt as default};

import{R as t}from"./iframe-BkK7VNFN.js";import{g as d}from"./utils-ePvtT4un.js";import{Y as p}from"./YAxisArgs-DZifQSAg.js";import{Y as r}from"./YAxis-CA9axApI.js";import{R as l}from"./zIndexSlice-wOt-9KH5.js";import{C as x}from"./ComposedChart-LeChIPOF.js";import{p as A}from"./Page-Cj8EiXz7.js";import{B as o}from"./Bar-DRmG006K.js";import{L as a}from"./Line-yKODlB3X.js";import{X as c}from"./XAxis-CP0TVFOl.js";import{T as g}from"./Tooltip-Ckpx3LYs.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-AOnWlzkJ.js";import"./get-DkFe6FfX.js";import"./Label-CBMUmlFh.js";import"./Text-DJffn9Uq.js";import"./ZIndexLayer-L9Bi0d3R.js";import"./index-DIfSAXy0.js";import"./index-jNoJMVKX.js";import"./PolarUtils-CTnnDHZv.js";import"./polarAxisSelectors-D1VH0RZE.js";import"./redux-toolkit.esm-B0x_rJPO.js";import"./axisSelectors-DJLlQ3FW.js";import"./diverging-DjXyNMUD.js";import"./CartesianAxis-HTGn8DDp.js";import"./tags-1ets24TJ.js";import"./Layer-BK9u--09.js";import"./types-7XEwbhwH.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./renderedTicksSlice-NeOQSCEn.js";import"./index-CAZi-9kt.js";import"./index-DvFPSxck.js";import"./RechartsWrapper-CZYzHFUz.js";import"./index-CS6ip2Ny.js";import"./fillDefinitions-pJ-Gmw4e.js";import"./CartesianChart-CClQ8-TR.js";import"./chartDataContext-Dtzd9Y17.js";import"./CategoricalChart-Cej6qlPe.js";import"./omit-BqXgNNTz.js";import"./dataEntryStyles-iew-NvQs.js";import"./Rectangle-Dn2-XRdb.js";import"./useAnimationId-D4lxWMk0.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils--S4L1_8Y.js";import"./tooltipContext-DBY8vAbn.js";import"./ErrorBarContext-CViLC_nY.js";import"./activeStyles-DGj9PKED.js";import"./SetGraphicalItem-Qigq_cxU.js";import"./getZIndexFromUnknown-BvKBsNGV.js";import"./useEffectiveDataKey-C-WlaCmj.js";import"./getRadiusAndStrokeWidthFromDot-Cn4Hxo5X.js";import"./Curve-xZC4wx5e.js";import"./step-n5zcHrU_.js";import"./path-BBMZd4YL.js";import"./ActivePoints-BYexD8oK.js";import"./Dot-AGQt8pR6.js";import"./Symbols-C7pndFSW.js";import"./symbol-IsN-pySj.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./Cross-Bs0i9UeK.js";import"./Sector-CCfTJv1D.js";const vt={component:r,argTypes:p,title:"Examples/cartesian/YAxis/WithLeftAndRightAxes"},e={render:i=>t.createElement("article",{style:{display:"flex",flexDirection:"column"}},t.createElement("div",{style:{width:"100%"}},t.createElement(l,{width:"100%",height:500},t.createElement(x,{data:A},t.createElement(o,{dataKey:"pv",fill:"red",yAxisId:"right"}),t.createElement(o,{dataKey:"uv",fill:"red",yAxisId:"right-mirror"}),t.createElement(a,{dataKey:"amt",fill:"green",yAxisId:"left"}),t.createElement(a,{dataKey:"amt",fill:"green",yAxisId:"left-mirror"}),t.createElement(c,{padding:{left:50,right:50},dataKey:"name",scale:"band"}),t.createElement(r,{...i,yAxisId:"left",orientation:"left",domain:["dataMin-20","dataMax"]}),t.createElement(r,{...i,yAxisId:"left-mirror",orientation:"left",mirror:!0,tickCount:8}),t.createElement(r,{...i,yAxisId:"right",orientation:"right",domain:["dataMin-20","dataMax"]}),t.createElement(r,{...i,yAxisId:"right-mirror",orientation:"right",mirror:!0,tickCount:20}),t.createElement(g,null)))),t.createElement("h4",null,`When an AxisId is specified on all provided axes of one type (XAxis, YAxis, ZAxis), recharts requires a
      {x,y,z}AxisId on the corresponding graphical element`)),args:d(p)},Kt=["WithLeftAndRightAxes"];var n,m,s;e.parameters={...e.parameters,docs:{...(n=e.parameters)==null?void 0:n.docs,source:{originalSource:`{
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
}`,...(s=(m=e.parameters)==null?void 0:m.docs)==null?void 0:s.source}}};export{e as WithLeftAndRightAxes,Kt as __namedExportsOrder,vt as default};

import{R as t}from"./iframe-C045b97_.js";import{g as d}from"./utils-ePvtT4un.js";import{Y as p}from"./YAxisArgs-DZifQSAg.js";import{Y as r}from"./YAxis-0rWQzQ9_.js";import{R as l}from"./zIndexSlice-CUGTgTRL.js";import{C as x}from"./ComposedChart-r4Mk1O-U.js";import{p as A}from"./Page-Cj8EiXz7.js";import{B as o}from"./Bar-Djsi5FMT.js";import{L as a}from"./Line-B1buS1w2.js";import{X as c}from"./XAxis-CTG_vPGs.js";import{T as g}from"./Tooltip-C-q3Bf4M.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-C2Cw5hPn.js";import"./get-DkFe6FfX.js";import"./Label-Bki_M3De.js";import"./Text-DScYN5Jc.js";import"./ZIndexLayer-DBn4yI0J.js";import"./index-Co97z7da.js";import"./index-BLdZTOCx.js";import"./PolarUtils-CTnnDHZv.js";import"./polarAxisSelectors-Cih1s9j3.js";import"./redux-toolkit.esm-BAf6EHAk.js";import"./axisSelectors-B1vzaFTB.js";import"./diverging-DjXyNMUD.js";import"./CartesianAxis-BwACzoht.js";import"./tags-1ets24TJ.js";import"./Layer-Dhd6qB_4.js";import"./types-vgBtEILQ.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./renderedTicksSlice-DFxxuamw.js";import"./index-CB3dQIh5.js";import"./index-BEa3bH68.js";import"./RechartsWrapper-BRblSMFy.js";import"./index-CgzoDGXe.js";import"./fillDefinitions-D4D1ctI8.js";import"./CartesianChart-D06Ksf-z.js";import"./chartDataContext-C_48pjhs.js";import"./CategoricalChart-DvdJLOEG.js";import"./omit-BqXgNNTz.js";import"./dataEntryStyles-D8gmWJAH.js";import"./Rectangle-C1k1wRqr.js";import"./useAnimationId-D26d14i4.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-DStI7q4C.js";import"./tooltipContext-wz4Hkqfl.js";import"./ErrorBarContext-j4ZXD7UD.js";import"./activeStyles-fEbFyB0x.js";import"./SetGraphicalItem-CM7EV7p8.js";import"./getZIndexFromUnknown-GlEYRABC.js";import"./useEffectiveDataKey-Cr_1usDh.js";import"./getRadiusAndStrokeWidthFromDot-CuchiQM2.js";import"./Curve-BHwcHsn4.js";import"./step-CaF2SAdP.js";import"./path-BBMZd4YL.js";import"./ActivePoints-D70qAi7-.js";import"./Dot-BVrwjp3Z.js";import"./Symbols-DlWu-Eq9.js";import"./symbol-EE7LIu8N.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./Cross-BqLtkwoW.js";import"./Sector-CEQf6y5k.js";const vt={component:r,argTypes:p,title:"Examples/cartesian/YAxis/WithLeftAndRightAxes"},e={render:i=>t.createElement("article",{style:{display:"flex",flexDirection:"column"}},t.createElement("div",{style:{width:"100%"}},t.createElement(l,{width:"100%",height:500},t.createElement(x,{data:A},t.createElement(o,{dataKey:"pv",fill:"red",yAxisId:"right"}),t.createElement(o,{dataKey:"uv",fill:"red",yAxisId:"right-mirror"}),t.createElement(a,{dataKey:"amt",fill:"green",yAxisId:"left"}),t.createElement(a,{dataKey:"amt",fill:"green",yAxisId:"left-mirror"}),t.createElement(c,{padding:{left:50,right:50},dataKey:"name",scale:"band"}),t.createElement(r,{...i,yAxisId:"left",orientation:"left",domain:["dataMin-20","dataMax"]}),t.createElement(r,{...i,yAxisId:"left-mirror",orientation:"left",mirror:!0,tickCount:8}),t.createElement(r,{...i,yAxisId:"right",orientation:"right",domain:["dataMin-20","dataMax"]}),t.createElement(r,{...i,yAxisId:"right-mirror",orientation:"right",mirror:!0,tickCount:20}),t.createElement(g,null)))),t.createElement("h4",null,`When an AxisId is specified on all provided axes of one type (XAxis, YAxis, ZAxis), recharts requires a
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

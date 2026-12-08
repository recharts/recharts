import{R as t}from"./iframe-CvifQDQa.js";import{g as d}from"./utils-ePvtT4un.js";import{Y as p}from"./YAxisArgs-I2w3cHIn.js";import{Y as r}from"./YAxis-CJaX5UL8.js";import{R as l}from"./zIndexSlice-74eU9NoM.js";import{C as x}from"./ComposedChart-B05SXfSm.js";import{p as A}from"./Page-Cj8EiXz7.js";import{B as o}from"./Bar-q267mLhq.js";import{L as a}from"./Line-OgwabYku.js";import{X as c}from"./XAxis-oUSHurYG.js";import{T as g}from"./Tooltip-C52DsAXC.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-DvPHE4d3.js";import"./get-DleaNqK5.js";import"./Label-BF_MPhc4.js";import"./Text-g59fmG5K.js";import"./ZIndexLayer-B5w1Wv10.js";import"./index-CMpQ1vlw.js";import"./index-CrPCct7N.js";import"./PolarUtils-CTnnDHZv.js";import"./polarAxisSelectors-sRSZFFXk.js";import"./redux-toolkit.esm-E3yut_6-.js";import"./axisSelectors-DIsV9_Vo.js";import"./diverging-DjXyNMUD.js";import"./CartesianAxis-D0RV0HdP.js";import"./Layer-C6rakRxB.js";import"./types-BDNY6RKp.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./renderedTicksSlice-BfJFkb10.js";import"./index-Dp9n7DnG.js";import"./index-CB9zcqbk.js";import"./RechartsWrapper-BsWbf1kN.js";import"./index-BaZE-q13.js";import"./fillDefinitions-DYDI8_8a.js";import"./CartesianChart-BS1sWc5K.js";import"./chartDataContext-D61CwNQ4.js";import"./CategoricalChart-nDgxYejw.js";import"./dataEntryStyles-CxuIHReC.js";import"./Rectangle-CcywIyRQ.js";import"./useAnimationId-BBxDrCxb.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-CloLlVOZ.js";import"./tooltipContext-DXCfUc7f.js";import"./ErrorBarContext-DdNKW845.js";import"./activeStyles-DGNWfWbg.js";import"./SetGraphicalItem-DAg0iXRd.js";import"./getZIndexFromUnknown-BtZXfoXA.js";import"./useEffectiveDataKey-Bgmku48_.js";import"./useZoomAwareAnimation-wbIrS5Yx.js";import"./omit-Bm9CEpLg.js";import"./isArguments-BTKMpaKc.js";import"./toFinite-C8RTRdg6.js";import"./getRadiusAndStrokeWidthFromDot-DOR7qPOM.js";import"./Curve-BEPOSM9I.js";import"./step-CebboFBM.js";import"./path-BBMZd4YL.js";import"./ActivePoints-K1d_AK54.js";import"./Dot-DAQ6mSBh.js";import"./Symbols-CulKfJwl.js";import"./symbol-DmU1Aifd.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./Cross-Cvv0vwFw.js";import"./Sector-Ch1HA1F7.js";const Mt={component:r,argTypes:p,title:"Examples/cartesian/YAxis/WithLeftAndRightAxes"},e={render:i=>t.createElement("article",{style:{display:"flex",flexDirection:"column"}},t.createElement("div",{style:{width:"100%"}},t.createElement(l,{width:"100%",height:500},t.createElement(x,{data:A},t.createElement(o,{dataKey:"pv",fill:"red",yAxisId:"right"}),t.createElement(o,{dataKey:"uv",fill:"red",yAxisId:"right-mirror"}),t.createElement(a,{dataKey:"amt",fill:"green",yAxisId:"left"}),t.createElement(a,{dataKey:"amt",fill:"green",yAxisId:"left-mirror"}),t.createElement(c,{padding:{left:50,right:50},dataKey:"name",scale:"band"}),t.createElement(r,{...i,yAxisId:"left",orientation:"left",domain:["dataMin-20","dataMax"]}),t.createElement(r,{...i,yAxisId:"left-mirror",orientation:"left",mirror:!0,tickCount:8}),t.createElement(r,{...i,yAxisId:"right",orientation:"right",domain:["dataMin-20","dataMax"]}),t.createElement(r,{...i,yAxisId:"right-mirror",orientation:"right",mirror:!0,tickCount:20}),t.createElement(g,null)))),t.createElement("h4",null,`When an AxisId is specified on all provided axes of one type (XAxis, YAxis, ZAxis), recharts requires a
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

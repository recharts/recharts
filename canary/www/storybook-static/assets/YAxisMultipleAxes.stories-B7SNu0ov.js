import{R as t}from"./iframe-C3LuKeu5.js";import{g as d}from"./utils-ePvtT4un.js";import{Y as p}from"./YAxisArgs-DZifQSAg.js";import{Y as r}from"./YAxis-UIEfUfxB.js";import{R as l}from"./zIndexSlice-D7YuBunP.js";import{C as x}from"./ComposedChart-dCZOqWrs.js";import{p as A}from"./Page-Cj8EiXz7.js";import{B as o}from"./Bar-BLCX39vr.js";import{L as a}from"./Line-DcBIim1R.js";import{X as c}from"./XAxis-CKLOuVhx.js";import{T as g}from"./Tooltip-Dd2qJKWk.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-CfRyrFc8.js";import"./get-DkFe6FfX.js";import"./Label-Hn7FHlXG.js";import"./Text-DMS1A51B.js";import"./ZIndexLayer-DjjWLIvu.js";import"./index-Bj_4e7Ax.js";import"./index-CH1bz6K6.js";import"./PolarUtils-CTnnDHZv.js";import"./viewport-DjiaIk91.js";import"./redux-toolkit.esm-BT5Z6NBc.js";import"./zoomAnimationRegistry-BKBVsERT.js";import"./renderedTicksSlice-JhGRarrV.js";import"./index-DpLxRa2P.js";import"./index-CL8_z5f6.js";import"./axisSelectors-DEuqjOVq.js";import"./diverging-Dlnc71xB.js";import"./CartesianAxis-Bo135qYD.js";import"./tags-1ets24TJ.js";import"./Layer-BEbWYaFf.js";import"./types-CcRZO7Hy.js";import"./getTicks-WnKlnDsB.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./RechartsWrapper-C4uL4WvF.js";import"./index-DBqY3nX0.js";import"./fillDefinitions-CoKSLc8k.js";import"./CartesianChart-Cz2rX60h.js";import"./chartDataContext-4oI2m_f2.js";import"./CategoricalChart-BbQv1lDW.js";import"./once-Cymp7K-m.js";import"./omit-BqXgNNTz.js";import"./dataEntryStyles-GKMWCIWl.js";import"./Rectangle-l2HhqZLJ.js";import"./useAnimationId-BJfcpnqf.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-BAZlOz39.js";import"./tooltipContext-iLDYRLEn.js";import"./ErrorBarContext-Czy3e7eb.js";import"./activeRowSelectors-VT4mA_0Z.js";import"./activeStyles-DCW8jfR5.js";import"./SetGraphicalItem-CwqrU6vt.js";import"./getZIndexFromUnknown-M5X7GXY6.js";import"./useEffectiveDataKey-D03zpfMB.js";import"./Curve-BspcUyZN.js";import"./step-BqjvTLVM.js";import"./path-BBMZd4YL.js";import"./ActivePoints-CyNlQuZF.js";import"./Dot-BTuWTO85.js";import"./Symbols-gnxOnTNS.js";import"./symbol-BA5-9k00.js";import"./useIsDotOffScreen-BMFuJZih.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./Cross-B4rxNJKr.js";import"./Sector-ByWre9Uy.js";const Lt={component:r,argTypes:p,title:"Examples/cartesian/YAxis/WithLeftAndRightAxes"},e={render:i=>t.createElement("article",{style:{display:"flex",flexDirection:"column"}},t.createElement("div",{style:{width:"100%"}},t.createElement(l,{width:"100%",height:500},t.createElement(x,{data:A},t.createElement(o,{dataKey:"pv",fill:"red",yAxisId:"right"}),t.createElement(o,{dataKey:"uv",fill:"red",yAxisId:"right-mirror"}),t.createElement(a,{dataKey:"amt",fill:"green",yAxisId:"left"}),t.createElement(a,{dataKey:"amt",fill:"green",yAxisId:"left-mirror"}),t.createElement(c,{padding:{left:50,right:50},dataKey:"name",scale:"band"}),t.createElement(r,{...i,yAxisId:"left",orientation:"left",domain:["dataMin-20","dataMax"]}),t.createElement(r,{...i,yAxisId:"left-mirror",orientation:"left",mirror:!0,tickCount:8}),t.createElement(r,{...i,yAxisId:"right",orientation:"right",domain:["dataMin-20","dataMax"]}),t.createElement(r,{...i,yAxisId:"right-mirror",orientation:"right",mirror:!0,tickCount:20}),t.createElement(g,null)))),t.createElement("h4",null,`When an AxisId is specified on all provided axes of one type (XAxis, YAxis, ZAxis), recharts requires a
      {x,y,z}AxisId on the corresponding graphical element`)),args:d(p)},Tt=["WithLeftAndRightAxes"];var n,m,s;e.parameters={...e.parameters,docs:{...(n=e.parameters)==null?void 0:n.docs,source:{originalSource:`{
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
}`,...(s=(m=e.parameters)==null?void 0:m.docs)==null?void 0:s.source}}};export{e as WithLeftAndRightAxes,Tt as __namedExportsOrder,Lt as default};

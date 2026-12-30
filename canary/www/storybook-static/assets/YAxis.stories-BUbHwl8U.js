import{R as t}from"./iframe-C3LuKeu5.js";import{g as y}from"./utils-ePvtT4un.js";import{Y as m}from"./YAxisArgs-DZifQSAg.js";import{Y as s}from"./YAxis-UIEfUfxB.js";import{R as h}from"./zIndexSlice-D7YuBunP.js";import{L as A}from"./LineChart-CbhpL3Ka.js";import{c as w}from"./Coordinate-geWwP0Ct.js";import{C as x}from"./CartesianGrid-B_AwGoD6.js";import{X as f}from"./XAxis-CKLOuVhx.js";import{L as E}from"./Legend-BsghA9Od.js";import{L as i}from"./Line-DcBIim1R.js";import{T as v}from"./Tooltip-Dd2qJKWk.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-CfRyrFc8.js";import"./get-DkFe6FfX.js";import"./Label-Hn7FHlXG.js";import"./Text-DMS1A51B.js";import"./ZIndexLayer-DjjWLIvu.js";import"./index-Bj_4e7Ax.js";import"./index-CH1bz6K6.js";import"./PolarUtils-CTnnDHZv.js";import"./viewport-DjiaIk91.js";import"./redux-toolkit.esm-BT5Z6NBc.js";import"./zoomAnimationRegistry-BKBVsERT.js";import"./renderedTicksSlice-JhGRarrV.js";import"./index-DpLxRa2P.js";import"./index-CL8_z5f6.js";import"./axisSelectors-DEuqjOVq.js";import"./diverging-Dlnc71xB.js";import"./CartesianAxis-Bo135qYD.js";import"./tags-1ets24TJ.js";import"./Layer-BEbWYaFf.js";import"./types-CcRZO7Hy.js";import"./getTicks-WnKlnDsB.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./RechartsWrapper-C4uL4WvF.js";import"./index-DBqY3nX0.js";import"./fillDefinitions-CoKSLc8k.js";import"./CartesianChart-Cz2rX60h.js";import"./chartDataContext-4oI2m_f2.js";import"./CategoricalChart-BbQv1lDW.js";import"./Symbols-gnxOnTNS.js";import"./symbol-BA5-9k00.js";import"./path-BBMZd4YL.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./once-Cymp7K-m.js";import"./Curve-BspcUyZN.js";import"./step-BqjvTLVM.js";import"./useAnimationId-BJfcpnqf.js";import"./dataEntryStyles-GKMWCIWl.js";import"./ActivePoints-CyNlQuZF.js";import"./Dot-BTuWTO85.js";import"./activeStyles-DCW8jfR5.js";import"./ErrorBarContext-Czy3e7eb.js";import"./SetGraphicalItem-CwqrU6vt.js";import"./useIsDotOffScreen-BMFuJZih.js";import"./ActiveShapeUtils-BAZlOz39.js";import"./useEffectiveDataKey-D03zpfMB.js";import"./Cross-B4rxNJKr.js";import"./Rectangle-l2HhqZLJ.js";import"./util-Dxo8gN5i.js";import"./Sector-ByWre9Uy.js";const jt={component:s,argTypes:m},b=r=>{if(r==="auto"||typeof r=="number")return r;const a=parseInt(r,10);return Number.isNaN(a)?120:a},o={render:r=>{const a=b(r.width);return t.createElement(h,{width:"100%",height:500},t.createElement(A,{width:600,height:300,data:w},t.createElement(x,{strokeDasharray:"3 3"}),t.createElement(f,null),t.createElement(s,{...r,width:a}),t.createElement(E,null),t.createElement(i,{dataKey:"y"}),t.createElement(v,null)))},args:{...y(m),dataKey:"pv",domain:[0,300],type:"number",allowDataOverflow:!0,tickMargin:20,angle:45,width:"120",label:{value:"The Axis Label",position:"center",angle:90}}},L=r=>{const{x:a,y:k,payload:C,padding:e}=r;return t.createElement("g",{transform:`translate(${a},${k})`},t.createElement("text",{x:0,y:0,dy:5,textAnchor:"end",fill:"#666",fontSize:"12"},C.value),e&&typeof e=="object"&&"top"in e&&t.createElement("text",{x:-5,y:0,dy:5,textAnchor:"end",fill:"#e74c3c",fontSize:"8"},"T:",e.top," B:",e.bottom),e&&typeof e=="object"&&"top"in e&&e.top>10&&t.createElement("circle",{cx:-30,cy:0,r:3,fill:"#e74c3c",opacity:.7}),e&&typeof e=="string"&&t.createElement("text",{x:-5,y:0,dy:15,textAnchor:"end",fill:"#e74c3c",fontSize:"8"},e))},n={render:r=>{const a=[{category:"Product A",value:400,target:450},{category:"Product B",value:300,target:350},{category:"Product C",value:200,target:250},{category:"Product D",value:278,target:300},{category:"Product E",value:189,target:220}];return t.createElement(h,{width:"100%",height:500},t.createElement(A,{data:a},t.createElement(x,{strokeDasharray:"3 3"}),t.createElement(f,{dataKey:"category"}),t.createElement(s,{...r,tick:t.createElement(L,null),width:100}),t.createElement(i,{type:"monotone",dataKey:"value",stroke:"#3498db",name:"Actual"}),t.createElement(i,{type:"monotone",dataKey:"target",stroke:"#e74c3c",strokeDasharray:"5 5",name:"Target"}),t.createElement(v,null),t.createElement(E,null)))},args:{...y(m),padding:{top:25,bottom:35},width:100,tickMargin:10}},Mt=["API","YAxisCustomTickWithPadding"];var p,c,l;o.parameters={...o.parameters,docs:{...(p=o.parameters)==null?void 0:p.docs,source:{originalSource:`{
  render: (args: Args) => {
    const width = getWidth(args.width);
    return <ResponsiveContainer width="100%" height={500}>
        <LineChart width={600} height={300} data={coordinateWithValueData}>
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis />
          <YAxis {...args} width={width} />
          <Legend />
          <Line dataKey="y" />
          <Tooltip />
        </LineChart>
      </ResponsiveContainer>;
  },
  args: {
    ...getStoryArgsFromArgsTypesObject(YAxisArgs),
    dataKey: 'pv',
    domain: [0, 300],
    type: 'number',
    allowDataOverflow: true,
    tickMargin: 20,
    angle: 45,
    width: '120',
    label: {
      value: 'The Axis Label',
      position: 'center',
      angle: 90
    }
  }
}`,...(l=(c=o.parameters)==null?void 0:c.docs)==null?void 0:l.source}}};var d,g,u;n.parameters={...n.parameters,docs:{...(d=n.parameters)==null?void 0:d.docs,source:{originalSource:`{
  render: (args: Args) => {
    const sampleData = [{
      category: 'Product A',
      value: 400,
      target: 450
    }, {
      category: 'Product B',
      value: 300,
      target: 350
    }, {
      category: 'Product C',
      value: 200,
      target: 250
    }, {
      category: 'Product D',
      value: 278,
      target: 300
    }, {
      category: 'Product E',
      value: 189,
      target: 220
    }];
    return <ResponsiveContainer width="100%" height={500}>
        <LineChart data={sampleData}>
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis dataKey="category" />
          <YAxis {...args} tick={<CustomYAxisTickWithPadding />} width={100} />
          <Line type="monotone" dataKey="value" stroke="#3498db" name="Actual" />
          <Line type="monotone" dataKey="target" stroke="#e74c3c" strokeDasharray="5 5" name="Target" />
          <Tooltip />
          <Legend />
        </LineChart>
      </ResponsiveContainer>;
  },
  args: {
    ...getStoryArgsFromArgsTypesObject(YAxisArgs),
    padding: {
      top: 25,
      bottom: 35
    },
    width: 100,
    tickMargin: 10
  }
}`,...(u=(g=n.parameters)==null?void 0:g.docs)==null?void 0:u.source}}};export{o as API,n as YAxisCustomTickWithPadding,Mt as __namedExportsOrder,jt as default};

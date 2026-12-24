import{R as t}from"./iframe-Dtz36kF9.js";import{g as y}from"./utils-ePvtT4un.js";import{Y as m}from"./YAxisArgs-DZifQSAg.js";import{Y as s}from"./YAxis-Bd7oftid.js";import{R as h}from"./zIndexSlice-C95KQRU9.js";import{L as A}from"./LineChart-CEQDQUZd.js";import{c as w}from"./Coordinate-geWwP0Ct.js";import{C as x}from"./CartesianGrid-BlbQkT33.js";import{X as f}from"./XAxis-B-xvXGUK.js";import{L as E}from"./Legend-DsGrSS20.js";import{L as i}from"./Line-zPzYskSo.js";import{T as v}from"./Tooltip-CmdjGk7g.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-Cucm-EkH.js";import"./get-DkFe6FfX.js";import"./Label-D07Ib0Ee.js";import"./Text-Dq0qmzea.js";import"./ZIndexLayer-C3b1odwG.js";import"./index-DxzK5kKc.js";import"./index-CGMuCvrm.js";import"./PolarUtils-CTnnDHZv.js";import"./polarAxisSelectors-DtRZKdV4.js";import"./redux-toolkit.esm-DbcOLvSI.js";import"./axisSelectors-C2UrAbNp.js";import"./diverging-DjXyNMUD.js";import"./CartesianAxis-CRok0_r_.js";import"./tags-1ets24TJ.js";import"./Layer-Bl7Z3srU.js";import"./types-CoLVgk8-.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./renderedTicksSlice-C4kerW9b.js";import"./index-CgLK5BIJ.js";import"./index-CYFAlnbt.js";import"./RechartsWrapper-C7riDdME.js";import"./index-B7qSlXhu.js";import"./fillDefinitions-Br0PgZNB.js";import"./CartesianChart-BsVR-XR0.js";import"./chartDataContext-EcUnH2md.js";import"./CategoricalChart-DQhNKaaE.js";import"./Symbols-CGzzXLe-.js";import"./symbol-BG_ARKpA.js";import"./path-BBMZd4YL.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./useIsDotOffScreen-D2y9NSkS.js";import"./dataEntryStyles-CqDuDljr.js";import"./Curve-Bg839w-O.js";import"./step-AejvJTmA.js";import"./useAnimationId-D_fR_hfZ.js";import"./ActivePoints-S9N6PuNs.js";import"./Dot-B-LHTQCm.js";import"./activeStyles-CNK976MB.js";import"./ErrorBarContext-BHgvkLEH.js";import"./SetGraphicalItem-Clx_uoaH.js";import"./ActiveShapeUtils-Dq4PvioY.js";import"./useEffectiveDataKey-gPqQk3nn.js";import"./Cross-BwkKN6TL.js";import"./Rectangle-DWC32nDm.js";import"./util-Dxo8gN5i.js";import"./Sector-KJpmQXss.js";const St={component:s,argTypes:m},b=r=>{if(r==="auto"||typeof r=="number")return r;const a=parseInt(r,10);return Number.isNaN(a)?120:a},o={render:r=>{const a=b(r.width);return t.createElement(h,{width:"100%",height:500},t.createElement(A,{width:600,height:300,data:w},t.createElement(x,{strokeDasharray:"3 3"}),t.createElement(f,null),t.createElement(s,{...r,width:a}),t.createElement(E,null),t.createElement(i,{dataKey:"y"}),t.createElement(v,null)))},args:{...y(m),dataKey:"pv",domain:[0,300],type:"number",allowDataOverflow:!0,tickMargin:20,angle:45,width:"120",label:{value:"The Axis Label",position:"center",angle:90}}},L=r=>{const{x:a,y:k,payload:C,padding:e}=r;return t.createElement("g",{transform:`translate(${a},${k})`},t.createElement("text",{x:0,y:0,dy:5,textAnchor:"end",fill:"#666",fontSize:"12"},C.value),e&&typeof e=="object"&&"top"in e&&t.createElement("text",{x:-5,y:0,dy:5,textAnchor:"end",fill:"#e74c3c",fontSize:"8"},"T:",e.top," B:",e.bottom),e&&typeof e=="object"&&"top"in e&&e.top>10&&t.createElement("circle",{cx:-30,cy:0,r:3,fill:"#e74c3c",opacity:.7}),e&&typeof e=="string"&&t.createElement("text",{x:-5,y:0,dy:15,textAnchor:"end",fill:"#e74c3c",fontSize:"8"},e))},n={render:r=>{const a=[{category:"Product A",value:400,target:450},{category:"Product B",value:300,target:350},{category:"Product C",value:200,target:250},{category:"Product D",value:278,target:300},{category:"Product E",value:189,target:220}];return t.createElement(h,{width:"100%",height:500},t.createElement(A,{data:a},t.createElement(x,{strokeDasharray:"3 3"}),t.createElement(f,{dataKey:"category"}),t.createElement(s,{...r,tick:t.createElement(L,null),width:100}),t.createElement(i,{type:"monotone",dataKey:"value",stroke:"#3498db",name:"Actual"}),t.createElement(i,{type:"monotone",dataKey:"target",stroke:"#e74c3c",strokeDasharray:"5 5",name:"Target"}),t.createElement(v,null),t.createElement(E,null)))},args:{...y(m),padding:{top:25,bottom:35},width:100,tickMargin:10}},Wt=["API","YAxisCustomTickWithPadding"];var p,c,l;o.parameters={...o.parameters,docs:{...(p=o.parameters)==null?void 0:p.docs,source:{originalSource:`{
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
}`,...(u=(g=n.parameters)==null?void 0:g.docs)==null?void 0:u.source}}};export{o as API,n as YAxisCustomTickWithPadding,Wt as __namedExportsOrder,St as default};
